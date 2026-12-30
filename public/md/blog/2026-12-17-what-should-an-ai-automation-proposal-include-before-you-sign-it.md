# What Should an AI Automation Proposal Include Before You Sign It?

> A plain checklist for Indian business owners: the nine things an AI automation proposal should spell out before you sign, and the red flags that mean you should wait.

Canonical: https://pratikbajoria.com/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it
Last updated: 2026-12-17

AI implementation · 2026-12-17 · 5 min read

A good AI automation proposal names one workflow, measures where it stands today, says exactly what data the tool will read and change, shows where a person reviews the output, defines how you will test it before go-live, and tells you what you keep if the contract ends.

If any of those six things is missing, ask for it in writing before you sign.

## Why the proposal matters more than the demo

Most AI automation deals in India are sold on a demo. The demo shows the happy path: a clean invoice, a polite customer query, a lead that fills every field. Your real workflow has scanned PDFs, half-filled forms and exceptions that nobody wrote down. The proposal is the only document that decides who handles those cases, who pays when something breaks, and what “done” means.

I read proposals the way I read any commercial contract as a Chartered Accountant: what is promised, what is measured, and what happens when it goes wrong. The checklist below follows that order.

## 1. One named workflow, with a start and an end

The scope should name the workflow in your own words, such as “vendor invoice received by email to entry posted in Tally”, and say where it starts and stops. “AI for the finance team” is not a scope. If the proposal covers several workflows, each should have its own line, price and acceptance test.

## 2. A baseline measured before work starts

Ask the vendor to record how the workflow performs today: time per item, error rate, items per month, or turnaround time. Without a baseline, nobody can prove the automation saved anything. The baseline should be agreed in writing and measured on your data, not on an industry average.

## 3. Exactly what data the tool will read, store and change

The proposal should list every system the automation connects to, whether it can only read or can also write, where the data is stored, and which outside AI services it calls. If personal data of customers, patients or staff passes through the tool, this matters legally. Under the Digital Personal Data Protection Act, 2023, a data fiduciary may involve a data processor to handle personal data on its behalf “only under a valid contract” ([DPDP Act, section 8(2)](https://www.indiacode.nic.in/bitstream/123456789/22037/2/a2023-22.pdf)). Your proposal or the contract behind it should cover that. This is general information, not legal advice; confirm your obligations with your own counsel.

## 4. Where a person reviews the output

Every proposal should mark the points where a human checks or approves the AI’s work, especially for anything that moves money, changes a customer record or sends a message in your name. India’s AI Governance Guidelines, unveiled by MeitY in November 2025, put human-centricity and accountable deployment at the centre ([PIB, MeitY AI Governance Guidelines](https://pib.gov.in/PressReleasePage.aspx?PRID=2186639)). In a proposal, that becomes a simple table: step, who reviews, and what happens if they reject it.

## 5. Acceptance tests on your real cases

Agree before signing how you will test the automation and what result counts as a pass. A useful test set includes normal cases and the awkward ones: a blurred scan, a duplicate invoice, a customer who writes in Hinglish. Tie the final payment milestone to passing these tests, not to a go-live date.

## 6. What happens when it is wrong

AI tools make mistakes, and the proposal should say how errors are caught, logged and fixed. Look for an exception queue, an error log you can see, a response time for fixes, and a manual fallback if the tool is switched off. NIST’s AI Risk Management Framework describes risk management as something that “should be continuous, timely, and performed throughout the AI system lifecycle” ([NIST AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)). A proposal that ends at go-live leaves that work to you.

## 7. Who owns what

The proposal should state who owns the workflow design, prompts, configuration, integration code and the data produced. You do not always need to own the vendor’s underlying platform, but you should own your process documentation and your data, and be able to export both.

## 8. Every cost line, including running costs

Ask for setup fees, monthly fees, per-use charges from AI model providers, and the cost of changes after go-live, shown separately. Running costs often depend on volume, so ask the vendor to show the calculation using your own monthly volumes from the baseline.

## 9. An exit plan

If you stop the contract, what do you keep? A good proposal promises handover documentation, access credentials, an export of your data and configuration, and a short transition period. If the answer is “you lose everything”, treat that as part of the price.

## Red flags that mean you should wait

- A promised saving or accuracy figure with no baseline behind it.
- No mention of where your data goes or which AI services see it.
- Payment tied to go-live rather than to passing agreed tests.
- No human review step for payments, customer messages or record changes.
- Support described only as “ongoing support”, with no response time or scope.
- No exit clause, or an exit that leaves you without documentation or data.

## A simple way to use this checklist

Print the nine points and mark each one in the proposal as clear, vague or missing. Send the vague and missing items back to the vendor as written questions. A vendor who answers them clearly is usually one you can work with. If you are still choosing between an agency and an independent consultant, the [guide to choosing an AI automation agency or consultant in India](https://pratikbajoria.com/blog/2026-10-28-ai-automation-agency-vs-consultant-in-india-how-to-choose) covers that decision, and the article on [managed AI transformation versus a one-off project](https://pratikbajoria.com/blog/2026-12-16-managed-ai-transformation-when-is-it-better-than-a-one-off-ai-project) explains which engagement model to ask for.

To rank which workflow deserves a proposal first, try the [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard). If you want an independent read of a proposal you already have, the [AI Opportunity Audit](https://pratikbajoria.com/audit) starts there.

## Frequently asked questions

### What should an AI automation proposal include?

It should name one workflow with a clear start and end, record a baseline of current performance, list the data and systems the tool will read and change, mark human review points, define acceptance tests on your real cases, explain how errors are handled, state ownership, show every cost line and include an exit plan.

### Should I pay an AI automation vendor upfront?

A part payment at the start is common, but link the larger share to milestones you can verify, especially passing agreed acceptance tests on your own data, rather than to a go-live date alone.

### How do I compare two AI automation proposals?

Compare them on the same nine points: scope, baseline, data access, human review, acceptance tests, error handling, ownership, total cost using your own volumes, and exit terms. A cheaper proposal that leaves several points vague often costs more later.

### Do I need a data processing agreement with an AI automation vendor?

If the vendor handles personal data of your customers, patients or staff on your behalf, the DPDP Act, 2023 expects that to happen under a valid contract. Ask your counsel whether your proposal and contract cover this.

## Sources

- [The Digital Personal Data Protection Act, 2023 (India Code)](https://www.indiacode.nic.in/bitstream/123456789/22037/2/a2023-22.pdf)
- [PIB: MeitY unveils India AI Governance Guidelines (5 November 2025)](https://pib.gov.in/PressReleasePage.aspx?PRID=2186639)
- [NIST AI Risk Management Framework: the AI RMF Core](https://airc.nist.gov/airmf-resources/airmf/5-sec-core/)

*Disclaimer: this article is general educational commentary. It is not legal, tax, audit or data-protection advice and does not create an adviser–client relationship. Laws, standards and thresholds change; check the current official text and take professional advice on your facts before acting.*

*Educational content; not financial, investment, or legal advice.*

## Related
- [AI Automation Agency vs Consultant in India: How to Choose](https://pratikbajoria.com/blog/2026-10-28-ai-automation-agency-vs-consultant-in-india-how-to-choose)
- [Managed AI Transformation: When Is It Better Than a One-Off AI Project?](https://pratikbajoria.com/blog/2026-12-16-managed-ai-transformation-when-is-it-better-than-a-one-off-ai-project)
- [AI Opportunity Audit](https://pratikbajoria.com/audit)
- [How Do You Measure ROI on an AI Workflow in the First 90 Days?](https://pratikbajoria.com/blog/2026-12-20-how-do-you-measure-roi-on-an-ai-workflow-in-the-first-90-days)
- [How Can a Professional Services Firm Draft Proposals with AI Safely?](https://pratikbajoria.com/blog/2026-12-29-how-can-a-professional-services-firm-draft-proposals-with-ai-safely)
- [All articles](https://pratikbajoria.com/blog)
