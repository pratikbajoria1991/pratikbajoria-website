# How Do You Measure ROI on an AI Workflow in the First 90 Days?

> A practical 90-day method to measure whether an AI workflow is paying back: baseline first, four numbers to track, hidden costs to count, and a clear day-90 decision.

Canonical: https://pratikbajoria.com/blog/2026-12-20-how-do-you-measure-roi-on-an-ai-workflow-in-the-first-90-days
Last updated: 2026-12-20

AI implementation · 2026-12-20 · 6 min read

You measure ROI on an AI workflow in the first 90 days by recording a baseline before go-live, tracking four numbers every week (time per item, error and rework rate, turnaround time and the human review effort), counting every running cost including your team’s correction time, and making a written decision at day 90 to scale, fix or stop. If you did not measure the “before”, you cannot prove the “after”.

Most AI pilots I see in Indian companies do not fail because the tool is bad. They fail because nobody can say, three months later, whether it helped. The vendor shows a dashboard of “tasks automated”, the team says it feels faster, and the CFO still has no number to take to the board. This guide gives owners and finance heads a simple way to get that number without a data team.

## Why the first 90 days matter

Ninety days is long enough to see a workflow through at least two or three month-end cycles, and short enough that you have not yet signed a long retainer or rebuilt the team around the tool. It is the window where a decision is still cheap.

It also matches how good AI governance thinks about risk. The NIST AI Risk Management Framework treats “Measure” as its own core function, separate from building and deploying, and expects measurement to continue through the system’s life rather than happen once at launch ([NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)). For a business owner, the practical version is simple: decide what you will measure before go-live, and look at it every week.

## Step 1: Record the baseline before go-live

Pick one workflow and measure it as it runs today, by hand, for two to four weeks. Do not use estimates from memory. People nearly always remember a manual task as slower or faster than it really is. Record these for the current, manual process:

- Volume: how many items (invoices, leads, tickets, orders) the team handles per week.
- Time per item: sample 20 to 30 items and time them, start to finish.
- Error and rework rate: how many items needed correcting, and how many came back later.
- Turnaround time: how long from the item arriving to it being done.
- People involved: who touches the item, and their approximate cost per hour.

Write the baseline down and share it with the vendor before the contract starts. If a vendor will not agree a baseline, that tells you how they plan to report results. My [guide on what an AI automation proposal should include](https://pratikbajoria.com/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it) covers how to put this in writing.

## Step 2: Track four numbers every week

After go-live, track the same measures each week, in a simple sheet. You do not need a dashboard tool for the first 90 days.

- Time per item, including review. Measure the full time a person still spends, including checking the AI’s output. A workflow that drafts in seconds but needs ten minutes of checking is not saving ten minutes.
- Error and rework rate. Count items where the AI was wrong and a person had to fix it, and items that went out wrong and came back. Rework that reaches a customer or a tax return costs far more than rework caught inside the team.
- Turnaround time. Faster turnaround often matters more than hours saved, for example quicker collections follow-up or faster replies to leads.
- Exception rate. The share of items the AI could not handle and passed to a person. A rising exception rate is the earliest warning that inputs have changed.

Also keep one line for adoption: how many items went through the AI workflow versus around it. If the team quietly keeps doing it the old way, the savings on paper are not real.

## Step 3: Count the full cost, not just the subscription

The cost side is where most ROI figures are flattered. List every cost line, not only the licence:

- Software subscriptions and usage-based charges.
- Setup and integration fees, spread over a sensible period.
- Your team’s time on setup, training and testing.
- Ongoing review and correction time (from Step 2).
- Vendor or retainer fees for monitoring and changes.
- Any extra controls you needed, such as access reviews or data-protection checks.

Then compare. A simple monthly view works: hours saved multiplied by the cost of those hours, plus any measurable benefit such as fewer penalties or faster collections, minus the full monthly cost. Use your own numbers. Do not accept a vendor’s industry average in place of your baseline.

## Step 4: Watch for gains that are not real

A few patterns make an AI workflow look better than it is:

- Time moved, not saved. Data entry drops, but review time rises by almost the same amount.
- Easy items only. The AI handles simple cases and passes hard ones to staff, so average time looks good while the difficult work is unchanged.
- Quality drift. Errors are low in month one and creep up as formats or suppliers change.
- Freed hours with no use. Hours saved only count if the team uses them for something of value or you avoid a hire you would otherwise have made.

An older post, [the Monday morning test for any AI workflow](https://pratikbajoria.com/blog/2026-09-29-the-monday-morning-test-for-any-ai-workflow), gives a quick way to check whether a workflow still works when nobody is watching.

## Step 5: Make a written decision at day 90

At day 90, put the baseline, the weekly numbers and the full cost on one page, and choose one of three outcomes:

- Scale: the numbers beat the baseline after full costs, errors are stable and the team uses it. Extend it to more volume or a second entity.
- Fix: some gain is visible, but review time, exceptions or adoption are holding it back. Agree specific changes and re-measure for another 30 to 60 days.
- Stop: no clear gain after full costs, or errors put customers, money or compliance at risk. Stop, keep the documentation, and record what you learned.

Stopping is a valid result. A pilot that ends cleanly at day 90 is far cheaper than a tool that runs for two years without anyone checking whether it pays.

## Where this fits

If you are still deciding whether an AI tool is worth buying at all, start with [how to know whether finance AI will pay for itself before you buy](https://pratikbajoria.com/blog/2026-09-21-how-do-you-know-finance-ai-will-pay-for-itself-before-you-buy). This article is for the next stage, once a workflow is live. To choose which workflow to measure first, the [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard) ranks your options, and the [AI Opportunity Audit](https://pratikbajoria.com/audit) sets the baseline with you before any build starts.

## Frequently asked questions

### How do you measure ROI on an AI workflow?

Record a baseline of time per item, error rate, turnaround and volume before go-live. Track the same measures weekly after go-live, including human review time. Subtract the full running cost, including staff correction time, from the measurable benefit, and compare against the baseline.

### How long does it take to see ROI from an AI workflow?

It depends on the workflow and your volumes, so there is no fixed answer. A 90-day window usually covers two or three monthly cycles, which is enough to see whether the numbers are moving and stable before you commit to scaling.

### What if we did not measure a baseline before go-live?

Measure one now by pausing the AI on a sample of items, or by timing a group still handled manually, for two to four weeks. It is less precise, but it is far better than relying on memory or a vendor’s average.

### Should human review time count as a cost?

Yes. Review and correction time is often the largest hidden cost of an AI workflow. Leaving it out makes the ROI look better than it is.

### When should we stop an AI pilot?

Stop when, after full costs, there is no clear gain over the baseline by day 90, or when errors put customers, money or compliance at risk. Keep the documentation so you can revisit it later.

## Sources

- [NIST AI Risk Management Framework: the AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)

*Disclaimer: this article is general educational commentary. It is not legal, tax, audit or data-protection advice and does not create an adviser–client relationship. Laws, standards and thresholds change; check the current official text and take professional advice on your facts before acting.*

*Educational content; not financial, investment, or legal advice.*

## Related
- [What should an AI automation proposal include before you sign it?](https://pratikbajoria.com/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it)
- [How do you know finance AI will pay for itself before you buy?](https://pratikbajoria.com/blog/2026-09-21-how-do-you-know-finance-ai-will-pay-for-itself-before-you-buy)
- [The Monday morning test for any AI workflow](https://pratikbajoria.com/blog/2026-09-29-the-monday-morning-test-for-any-ai-workflow)
- [How Do You Document an AI Workflow So It Survives Staff Turnover?](https://pratikbajoria.com/blog/2026-12-30-how-do-you-document-an-ai-workflow-so-it-survives-staff-turnover)
- [All articles](https://pratikbajoria.com/blog)
