export default function (eleventyConfig) {
  // Copy static assets straight through to the built site
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  // src/CNAME belongs to a custom domain and is deliberately absent while the
  // site lives at ranjitlall.github.io/cts-website. When the Oxford hostname is
  // granted, recreate src/CNAME containing just that hostname and this line
  // ships it with the build. A missing file here is not an error.
  eleventyConfig.addPassthroughCopy("src/CNAME");

  // A stamp that changes with every build. Added to the stylesheet link so
  // browsers fetch the new styles after each deploy instead of a cached copy.
  eleventyConfig.addGlobalData("buildVersion", Date.now().toString(36));

  // --- Collections -----------------------------------------------------
  // Each of these reads the Markdown files in src/content/<folder>/.
  // The CMS writes to exactly these folders, so anything a collaborator
  // adds through the admin panel appears here automatically.

  eleventyConfig.addCollection("news", (collection) =>
    collection
      .getFilteredByGlob("src/content/news/*.md")
      .sort((a, b) => b.data.date - a.data.date)
  );

  eleventyConfig.addCollection("events", (collection) =>
    collection
      .getFilteredByGlob("src/content/events/*.md")
      .sort((a, b) => a.data.date - b.data.date)
  );

  // CTS Insights: short pieces by CTS researchers, newest first.
  // One Markdown file per piece in src/content/insights/.
  eleventyConfig.addCollection("insights", (collection) =>
    collection
      .getFilteredByGlob("src/content/insights/*.md")
      .sort((a, b) => b.data.date - a.data.date)
  );

  eleventyConfig.addCollection("people", (collection) =>
    collection
      .getFilteredByGlob("src/content/people/*.md")
      .sort((a, b) => (a.data.order || 99) - (b.data.order || 99))
  );

  // --- Filters ---------------------------------------------------------

  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  // 14 March 2026
  eleventyConfig.addFilter("longDate", (value) => {
    const d = new Date(value);
    return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
  });

  // 2026-03-14 (for <time datetime="">)
  eleventyConfig.addFilter("isoDate", (value) =>
    new Date(value).toISOString().split("T")[0]
  );

  eleventyConfig.addFilter("year", (value) => new Date(value).getUTCFullYear());

  eleventyConfig.addFilter("limit", (array, n) => array.slice(0, n));

  // Approximate reading time for a piece, in minutes (about 220 words a minute)
  eleventyConfig.addFilter("readingTime", (html) => {
    const words = String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
  });

  // Find a person (from collections.people) by their file name, e.g. "julian-cortes"
  eleventyConfig.addFilter("personBySlug", (people, slug) =>
    (people || []).find((p) => p.page.fileSlug === slug)
  );

  // CTS Papers in one series: "working" (the default when a paper has no `series`) or "policy".
  eleventyConfig.addFilter("paperSeries", (papers, series) =>
    (papers || []).filter((p) => (p.series || "working") === series)
  );

  // The most recent outputs for a research theme panel: working papers and Insights
  // pooled, sorted newest first, capped at `max`, then split back into the two lists.
  eleventyConfig.addFilter("latestThemeOutputs", (papers, insights, theme, max = 3) => {
    const tagged = (x) => (x.themes || (x.data && x.data.themes) || []).includes(theme);
    const pool = [
      ...(papers || []).filter(tagged).map((x) => ({ kind: "paper", item: x, date: new Date(x.date) })),
      ...(insights || []).filter(tagged).map((x) => ({ kind: "insight", item: x, date: new Date(x.date) })),
    ].sort((a, b) => b.date - a.date).slice(0, max);
    return {
      papers: pool.filter((x) => x.kind === "paper").map((x) => x.item),
      insights: pool.filter((x) => x.kind === "insight").map((x) => x.item),
    };
  });

  // Working papers or Insights tagged with a research theme ("power", "labour", "supply-chains").
  // Papers carry `themes` directly; Insights carry it in their front matter.
  eleventyConfig.addFilter("withTheme", (items, theme) =>
    (items || []).filter((p) => (p.themes || (p.data && p.data.themes) || []).includes(theme))
  );

  // Select collection items whose front-matter field equals a value
  eleventyConfig.addFilter("where", (array, key, value) =>
    array.filter((item) => item.data[key] === value)
  );

  // Is this event still in the future?
  eleventyConfig.addFilter("upcoming", (events) => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return events.filter((e) => new Date(e.data.date) >= now);
  });

  eleventyConfig.addFilter("past", (events) => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return events.filter((e) => new Date(e.data.date) < now).reverse();
  });

  return {
    // Set to "/cts-website/" for a GitHub project site; "/" at a custom domain.
    pathPrefix: "/",

    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
