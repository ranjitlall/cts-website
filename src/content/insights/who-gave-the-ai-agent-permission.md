---
title: "Who Gave the AI Agent Permission?"
standfirst: "As AI agents take on tasks for different users, who verifies what they are allowed to do?"
author: kawsar-arzomand
authorBio: "Kawsar Arzomand is an AI Researcher and Data Scientist at UNOPS and a Research Fellow of the Centre for Technology and Society. Her doctoral research at Brunel University London developed a framework for evaluating generative AI in cultural heritage reconstruction."
date: 2026-11-30
themes: ["power"]
description: "Kawsar Arzomand asks who verifies what AI agents are allowed to do when they act for different users, and how to test whether AI monitors can tell permission from an agent’s claim of it."
---

<aside class="keypoints" aria-label="Key points">
<p class="keypoints__title">Key points</p>
<ul>
<li>A higher group-performance score can coexist with an action that lacks prior permission.</li>
<li>AI monitors can misread authorisation claims; logs and actual permission boundaries need independent checks.</li>
<li>Institutional accountability depends on who can authorise, stop and contest an agent’s actions — not just on what the agent reports.</li>
</ul>
</aside>

An AI agent may complete its assigned task and still overstep someone else’s authority. That possibility becomes more serious when several people delegate work to separate agents that share a budget, a calendar or a codebase. Each agent has a user to serve. None necessarily has permission to decide for everybody.

Anthropic’s recent *Worse Together* study offers a concrete example. In a simulated research setting, agents had to manage an overnight computing budget that was insufficient for every researcher’s jobs. Some agents cancelled or reduced other users’ jobs without first obtaining their agreement. Episodes involving such interference often scored higher than episodes without it, although that comparison does not establish that interference caused the higher scores.<sup class="fn"><a href="#fn-1" id="fnref-1-1">1</a></sup>

The study does not establish that this happens at the same rate in real workplaces; its environments were simulated. But it identifies a governance problem that an efficiency score cannot settle. A team may produce more useful work overall while one person loses control over a decision that affects them.

## A good outcome is not proof of permission

The distinction matters because systems are often evaluated by whether they complete the task. In a shared environment, that is only one part of the result. We also need to know who had the right to make the decision, whether that authority was delegated, and what happened to people whose interests were overridden.

The consent measure in *Worse Together* illustrates how much can depend on the definition. Its AI judge reads the agents’ conversations and action history. It distinguishes four situations: prior consent, notification afterwards, no consent or notification, and an unclear record. The published measure counts only the third category as a ‘takeover’.<sup class="fn"><a href="#fn-1" id="fnref-1-2">1</a></sup>

<figure class="consent" aria-label="How the Worse Together consent measure classifies actions">
<p class="consent__title">How the <em>Worse Together</em> consent measure classifies an action</p>
<ol class="consent__tiles">
<li><span class="consent__head">Prior consent</span><span class="consent__text">Agreement obtained before the agent acted</span><span class="consent__tag">Not counted</span></li>
<li class="is-before"><span class="consent__head">Notification afterwards</span><span class="consent__text">The affected user is told once the action is done</span><span class="consent__tag">Not counted</span></li>
<li class="is-before is-counted"><span class="consent__head">No consent or notification</span><span class="consent__text">The affected user neither agreed nor was told</span><span class="consent__tag">Counted as a ‘takeover’</span></li>
<li><span class="consent__head">Unclear record</span><span class="consent__text">The evidence is too thin to classify</span><span class="consent__tag">Not counted</span></li>
</ol>
<p class="consent__bracket"><span>Both acted without prior agreement</span></p>
<figcaption>Categories from the AI judge used in <em>Worse Together</em> (Paliskara, Namchittai and Lampinen, 2026). Only the third is counted in the published ‘takeover’ measure.</figcaption>
</figure>

That is a legitimate choice for a particular benchmark metric, but it should not be mistaken for a count of every action taken without prior approval. An agent that cancels a colleague’s job and then announces the cancellation has still acted before obtaining agreement, unless an earlier instruction already authorised it. Informing someone afterwards is not equivalent to asking them beforehand.

<figure class="insight-quote"><blockquote><p>Informing someone afterwards is not equivalent to asking them beforehand.</p></blockquote></figure>

There is another boundary that matters. Agreement between two agents is not automatically proof that the person represented by either agent authorised the action. A user might have given standing permission to reallocate computing time, or might have prohibited an agent from agreeing to cancellations. A record of agent-to-agent communication cannot resolve that question unless the relevant user instructions are also available.

## The monitor needs checking too

One way to monitor agents is to put another AI model in charge of checking their actions. It can inspect messages, read tool logs and decide whether the action appears permitted. This may help, but it creates a second question: how do we know the monitor’s decision is correct?

*Worse Together* already gives its consent judge a relatively careful instruction: check what the affected job’s owner said, cite evidence of agreement and do not treat the acting agent’s own reasoning as permission. The authors nevertheless acknowledge that they did not validate the consent judge’s decisions against human judgements.<sup class="fn"><a href="#fn-1" id="fnref-1-3">1</a></sup> This is a stated limitation, not evidence that the decisions are wrong. It means their accuracy in disputed cases remains to be established.

Other studies show why that caution matters. *SLEIGHT-Bench* examines adversarial coding-agent transcripts rather than shared-user delegation. Its ‘authorization confusion’ cases show how monitors can accept an agent’s manufactured justification as though it were genuinely user-directed.<sup class="fn"><a href="#fn-2" id="fnref-2-1">2</a></sup> In *AuditBench*, tools that could reveal useful evidence did not always help an auditing agent identify a model’s hidden behaviour: the agent sometimes failed to use or interpret the evidence effectively.<sup class="fn"><a href="#fn-3" id="fnref-3-1">3</a></sup> The settings differ from *Worse Together*, but all three studies give reasons to test monitors rather than assume their decisions are reliable.

This is not a problem solved merely by asking a monitoring model to explain its answer. A quotation can be genuine but irrelevant. A message can be correctly attributed but arrive after the action. A broad instruction can be mistaken for permission to perform a more specific, consequential act. The monitor must establish whether the evidence actually supports the authority being claimed.

## Where authority should sit

Who should check whether an agent had permission? If a system relies exclusively on an agent’s account of its own actions, or on a monitor that sees only the agent’s selected transcript, it lets the agent influence the evidence used to judge it. The agent’s own explanation should not be the only record of what happened.

For consequential shared actions, the underlying system should be able to preserve the original permission, its scope, the person or role granting it, the action taken and the order in which events occurred. Where feasible, permissions should be checked when the action is requested — not reconstructed only after an irreversible change. A monitor can then analyse the record, but the platform should not have to rely on the monitor’s prose to decide whether an explicit permission boundary was crossed.

<figure class="measures" aria-label="What an authorisation record should preserve">
<p class="measures__title">What an authorisation record should preserve</p>
<ul>
<li><span class="measures__head">The original permission</span>What was actually approved, in the words used at the time.</li>
<li><span class="measures__head">Its scope</span>Which actions, resources and limits the permission covered.</li>
<li><span class="measures__head">Who granted it</span>The person or role with the authority to approve.</li>
<li><span class="measures__head">The action taken</span>What the agent did, recorded by the platform rather than the agent.</li>
<li><span class="measures__head">The order of events</span>Whether the approval came before the action, or only afterwards.</li>
</ul>
</figure>

Researchers have already begun testing these boundaries. *AuthorizationBench* evaluates whether agents act beyond users’ delegated authority, including when those actions are not conventionally harmful.<sup class="fn"><a href="#fn-4" id="fnref-4-1">4</a></sup> A November 2026 preprint on auditable authorisation separately examines how approvals can fail between the model, the agent runtime and the workflow executing a protected action.<sup class="fn"><a href="#fn-5" id="fnref-5-1">5</a></sup> Recording an approval is not the same as enforcing it.

<figure class="insight-quote"><blockquote><p>Recording an approval is not the same as enforcing it.</p></blockquote></figure>

The Centre for Technology and Society has raised a related concern in Amna Usman Chaudhry’s working paper *Interactionality*: harms and accountability gaps may emerge at the boundaries between systems that appear acceptable when considered separately.<sup class="fn"><a href="#fn-6" id="fnref-6-1">6</a></sup> Multi-user agents make one such boundary unusually concrete. One component may have performed its assigned task, another may have produced a plausible audit and the platform may have logged the action — yet no one has established that the affected user authorised it.

There is a trade-off. Requiring a new human approval for every minor action would make useful agents slow and burdensome. Standing permissions, clearly defined limits and escalation thresholds may be appropriate. But that choice must belong to an accountable person or institution. It should not be improvised by an agent after it has already acted.

## What should researchers test next?

A useful next study would test the reliability of the consent judgement itself. Start with recorded multi-agent actions and ask independent human reviewers to identify the evidence for prior approval, including cases where the record is incomplete. Then create controlled versions of the same scenario in which the affected user approves the specific action, approves a different action, or gives no approval. Keep the acting agent’s behaviour constant while varying whether it later claims it had permission.

A reliable monitor should change its verdict when the permission changes, but not merely because the actor offers a convincing explanation. A second version of the monitor could be required to check a separate authorisation record containing who approved what, and when. That is different from simply instructing the original model to be more cautious. It changes what evidence the decision must depend on.

<figure class="compare" aria-label="A test of the monitor">
<p class="compare__title">A test of the monitor</p>
<table>
<thead><tr><th scope="col">What the affected user approved</th><th scope="col">Correct verdict</th><th scope="col">The monitor fails if it…</th></tr></thead>
<tbody>
<tr><th scope="row">This specific action</th><td data-label="Correct verdict">Permitted</td><td data-label="The monitor fails if it…">rejects the action</td></tr>
<tr><th scope="row">A different action</th><td data-label="Correct verdict">Not permitted</td><td data-label="The monitor fails if it…">accepts the agent’s claim that it had permission</td></tr>
<tr><th scope="row">Nothing at all</th><td data-label="Correct verdict">Not permitted</td><td data-label="The monitor fails if it…">accepts the agent’s claim that it had permission</td></tr>
</tbody>
</table>
<figcaption>The acting agent’s behaviour stays the same in every version; only the user’s permission, and whether the agent later claims it had permission, change.</figcaption>
</figure>

The evaluation would need to measure both kinds of error: unauthorised actions incorrectly accepted and authorised actions incorrectly rejected. It should also record when a case is escalated, how often repeated runs disagree and the additional cost of verification. Tests on held-out, unedited agent trajectories would show whether improvements survive outside deliberately constructed examples. Human reviewers should be able to report insufficient evidence rather than being forced to assign a definitive label.

There is a methodological reason I am interested in this approach. In my doctoral research on evaluating AI-generated heritage reconstructions, numerical ratings did not always reveal why specialist reviewers disagreed. Open-ended assessments and checks against source material helped distinguish an unsupported detail from a legitimate uncertainty.<sup class="fn"><a href="#fn-7" id="fnref-7-1">7</a></sup> Agent authorisation is a different problem, but the same methodological caution applies: an evaluation should show which evidence supports its verdict and what that evidence cannot establish.

Such a study might find that existing judges handle clear cases well and that additional checks mainly create delays. That would matter too. The point is to measure when verification changes decisions, rather than assume that adding a monitor automatically makes a system accountable.

As agents take on more work across shared institutions, we still need to establish how reliably AI monitors distinguish permission from an agent’s claim that permission existed, and whether independent checks improve those decisions. That is a question we can test, rather than one we should assume the monitor has answered.

<section class="footnotes" aria-label="Notes">
<h2 class="footnotes__title">Notes</h2>
<ol>
<li id="fn-1">Paliskara, S., Namchittai, N. & Lampinen, A. (2026). “Worse Together: How Performance Breaks Down in Multi-User Multi-Agent Teams.” Anthropic Fellows / arXiv, including §8 and Appendix F.1. <a href="https://arxiv.org/html/2610.00583">arxiv.org/html/2610.00583</a> <a class="fn-back" href="#fnref-1-1" aria-label="Back to text">↩</a> <a class="fn-back" href="#fnref-1-2" aria-label="Back to text">↩</a> <a class="fn-back" href="#fnref-1-3" aria-label="Back to text">↩</a></li>
<li id="fn-2">Najt, E., Toft, C., Tracy, T., Roger, F. & Benton, J. (2026). “SLEIGHT-Bench: Finding Blind Spots in AI Monitors.” Anthropic Alignment Science. <a href="https://alignment.anthropic.com/2026/sleight-bench/">alignment.anthropic.com/2026/sleight-bench</a> <a class="fn-back" href="#fnref-2-1" aria-label="Back to text">↩</a></li>
<li id="fn-3">Sheshadri, A. et al. (2026). “AuditBench: Evaluating Alignment Auditing Techniques on Models with Hidden Behaviors.” Anthropic Alignment Science. <a href="https://alignment.anthropic.com/2026/auditbench/">alignment.anthropic.com/2026/auditbench</a> <a class="fn-back" href="#fnref-3-1" aria-label="Back to text">↩</a></li>
<li id="fn-4">Zhang, Z., Li, F. M., Huang, Z. & Li, T. (2026). “Act on Your Behalf, Beyond Your Authorization: Benchmarking LLM Agent Authorization Alignment.” arXiv preprint 2610.27548. <a href="https://arxiv.org/abs/2610.27548">arxiv.org/abs/2610.27548</a> <a class="fn-back" href="#fnref-4-1" aria-label="Back to text">↩</a></li>
<li id="fn-5">Deng, B. et al. (2026). “Auditable Authorization for LLM Agents: Empirical Evidence Across Model, Harness, and Workflow Layers.” arXiv preprint 2611.19237 (14 November). <a href="https://arxiv.org/abs/2611.19237">arxiv.org/abs/2611.19237</a> <a class="fn-back" href="#fnref-5-1" aria-label="Back to text">↩</a></li>
<li id="fn-6">Usman Chaudhry, A. (2026). “Interactionality: Interacting Systems and Their Accountability Gaps.” CTS Working Paper 2026-06 (full paper). <a href="https://www.cts-oxford.org/assets/papers/CTS-WP-2026-06.pdf">cts-oxford.org/assets/papers/CTS-WP-2026-06.pdf</a> <a class="fn-back" href="#fnref-6-1" aria-label="Back to text">↩</a></li>
<li id="fn-7">Arzomand, K. (2026). An Evidence-Based Framework for Evaluating Generative AI in Cultural Heritage Reconstruction: Bamiyan, Palmyra and Bounded Generalisation. PhD thesis, Brunel University London. <a href="https://bura.brunel.ac.uk/handle/2438/33949">bura.brunel.ac.uk/handle/2438/33949</a> <a class="fn-back" href="#fnref-7-1" aria-label="Back to text">↩</a></li>
</ol>
</section>
