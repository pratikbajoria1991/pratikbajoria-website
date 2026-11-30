# Auditing a Client That Uses AI: How a CA Tests Internal Financial Controls

> How a CA should audit a client that uses AI in its books: section 143(3)(i) IFC testing, rule 11(g) audit trail checks, SEBI CFO certification and a decision rubric.

Canonical: https://pratikbajoria.com/blog/2026-11-30-auditing-a-client-that-uses-ai-how-a-ca-tests-internal-financial-controls
Last updated: 2026-11-30

CA insights · 2026-11-30 · 7 min read

How a CA should audit a client that uses AI in its books: section 143(3)(i) IFC testing, rule 11(g) audit trail checks, SEBI CFO certification and a decision rubric.

Key takeaways

- Where an AI step sits inside a control over financial reporting, it falls within the auditor’s section 143(3)(i) opinion on internal financial controls.
- Sort each AI use by what it can change: it drafts, it proposes an entry, or it posts directly; anything that posts needs IT general controls.
- Test the human review around the tool and re-perform a sample of its outputs; NIST’s Generative AI Profile names automation bias as a risk.
- Rule 11(g) audit trail reporting still applies to private companies exempt from IFC reporting; shared integration users and imported journals are the usual gaps.
- For listed companies, the CEO and CFO must tell the auditors and audit committee about significant changes in internal control over financial reporting under SEBI’s Listing Regulations.

Interim audit work for March year-end companies usually starts around now, and this year one phrase keeps turning up in walkthroughs: “that step is done by the AI now.” Purchase invoices are read by an extraction tool. A bot matches the bank statement. Someone in finance drafts the provisions schedule with an assistant inside Excel.

None of that is a problem in itself. The auditor’s question is whether a control still exists around each step, who owns the output, and whether the books still carry an audit trail you can report on. Here is the method I would use.

## Why this is a reporting question, not a curiosity

Four provisions make a client’s AI use something the auditor has to deal with.

- **Internal financial controls.** Under [section 143(3)(i) of the Companies Act, 2013](https://www.indiacode.nic.in/handle/123456789/2114), the auditor reports whether the company has adequate internal financial controls with reference to financial statements and whether they operate effectively. For a listed company, section 134(5)(e) has the directors state that they laid those controls down. If an AI step sits inside a control, it is inside the scope of that opinion.
- **The private company exemption.** [MCA notification G.S.R. 583(E)](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_22_29_00008_201318_1517807327856&filename=Exemption+to+Private+Companies+under+section+462+of+CA%2C+2013.pdf&type=notification) of 13 June 2017 takes clause (i) away from private companies that are one person or small companies, or that have turnover below ₹50 crore in the latest audited financial statements and borrowings below ₹25 crore at all times during the year; a July 2017 corrigendum made the two limits cumulative. The exemption is lost if the company has defaulted in filing its financial statements or annual return.
- **The audit trail.** The proviso to rule 3(1) of the Companies (Accounts) Rules, 2014 (inserted by [G.S.R. 205(E)](https://www.indiacode.nic.in/ViewFileUploaded?file=g.s.r._205%28e%29-company_%28accounts%29_amendment_rules%2C_2021.pdf&path=AC_CEN_22_29_00008_201318_1517807327856%2Frulesindividualfile%2F), for financial years starting on or after 1 April 2023) requires accounting software that records an audit trail of every transaction and an edit log of every change, which cannot be disabled. [Rule 11(g) of the Companies (Audit and Auditors) Rules](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_22_29_00008_201318_1517807327856&filename=g.s.r._206%28e%29-companies_%28audit_and_auditors%29_amendment_rules%2C_2021..pdf&type=rule) then has the auditor report whether that feature operated throughout the year for all transactions and was not tampered with. The IFC exemption does not remove this.
- **Listed companies.** Under regulation 17(8) and Part B of Schedule II of the [SEBI Listing Regulations](https://www.sebi.gov.in/sebi%5Fdata/attachdocs/jun-2026/1780915347745.pdf), the CEO and CFO accept responsibility for internal control over financial reporting and must tell the auditors and the audit committee about significant changes in it during the year. Moving a review step from a person to a model looks to me like exactly that kind of change.

## Step 1: get an honest inventory

The AI policy on the client’s intranet is not the inventory. Ask the people who prepare the numbers, during the walkthrough, which tools they actually use, including any personal chatbot accounts. For each use, record five things: what goes in, what comes out, who acts on the output, which system or ledger it touches, and whose login it runs under.

In mid-market finance teams, the uses that touch the financial statements tend to be the same few: document extraction in payables, bank or sub-ledger matching, accrual or provision drafts, variance commentary and, increasingly, an agent that posts something. My [month-end close guide](https://pratikbajoria.com/blog/2026-11-05-ai-for-month-end-close-in-indian-mid-market-finance-teams) describes where these usually sit in the close calendar.

## Step 2: sort each use by what it can change

I sort every use into one of three positions.

1. **It drafts, and a person decides.** A provision schedule or a variance note. The control is the person’s review, and the AI is just a faster preparer.
2. **It proposes an entry, and a person posts it.** Invoice extraction feeding a posting queue. The control is the approval before posting, plus a completeness check that every source document reached the queue.
3. **It posts directly.** An integration that writes matched bank entries or journals into the ledger. Now the tool is part of the control, and it needs IT general controls: who can access and configure it, how changes are approved, and how exceptions are monitored.

The third position is the one to slow down on. My piece on [AI agents in accounting](https://pratikbajoria.com/blog/2026-10-27-ai-agents-for-accounting-in-india-what-to-let-them-do-unsupervised) sets out which tasks should never sit there without a human gate.

## Step 3: test the review, not the model

You cannot audit the model itself, but you can audit the human control around it. [NIST’s Generative AI Profile (NIST AI 600-1)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) names confabulation, meaning confidently stated but false output, as a core risk, and describes automation bias: excessive deference to automated systems. In practice that looks like a reviewer approving a whole batch of extracted invoices in minutes because the tool is “usually right”.

So ask the reviewer what exactly they check, what would make them stop, and to show you the exceptions they raised this quarter. A review that has never rejected anything is a warning sign. Then re-perform a sample of AI outputs against the source documents. If you find an error the reviewer passed, the control did not operate, whatever the sign-off log says. It is the standard I apply in [AI in audit working papers](https://pratikbajoria.com/blog/2026-09-30-ai-for-audit-working-papers-in-india-what-a-ca-should-automate-and-what-must-stay-human).

## Step 4: follow the audit trail into the AI step

AI integrations commonly undermine rule 11(g) in three ways.

- **A shared integration user.** Every entry the tool posts shows the same user ID, so the edit log cannot show who approved what. Ask for a distinct service account and an approval record that links to each entry.
- **Work done outside the books.** Entries prepared in an AI tool or spreadsheet and imported as one journal. The edit log starts at import, and everything before it, including any change a person made to the AI’s draft, is invisible.
- **Settings the tool can change.** If the integration account has rights that could switch logging off on the tables it writes to, the “cannot be disabled” condition is in question.

[Microsoft’s guidance on India audit trail requirements](https://learn.microsoft.com/en-us/dynamics365/finance/localizations/india/india-audit-trail-edit) for Dynamics 365 Finance states that customers remain responsible for operating in line with the legislation. For Tally-based clients, my [Tally Prime guide](https://pratikbajoria.com/blog/2026-10-22-ai-for-tally-prime-automating-data-entry-without-losing-control-of-the-books) covers the posting side.

## Step 5: change management for things that are not code

Traditional change management looks for code releases. AI tools change in other ways: someone edits a prompt or a matching rule, or the vendor updates the underlying model without the client doing anything. Ask who can edit prompts and rules, whether those edits are logged and approved, whether the vendor notifies model changes, and whether the client re-tested after one. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) organises this under its Govern, Map, Measure and Manage functions. It is a useful checklist of what a mature owner would have documented.

Decision rubric for auditing a client’s AI use under internal financial controls. Evaluation framework only; adapt it to the engagement. Not audit guidance or benchmark data.

| Client AI use | Control question | Minimum evidence | Deficiency signal |
| --- | --- | --- | --- |
| Drafts a schedule or note for a person | Does the reviewer check against source, not just read the draft? | Review evidence and exceptions raised; re-performed sample | The review has never rejected anything |
| Extracts documents into a posting queue | Is every source document captured, and is posting approved? | Completeness check from document count to queue; approval record per entry | Totals do not tie, or approval is a batch click |
| Matches bank or sub-ledger items | Who accepts each class of match, and on what basis? | Match basis recorded; reviewer sign-off per class; sample re-performed | Matches cleared with no basis shown |
| Posts entries directly into the ledger | Do IT general controls cover the tool as part of the control? | Distinct service account; access list; exception monitoring | Shared user ID, or the account can change logging |
| Prompts, rules and model versions | Are changes approved, logged and re-tested? | Change log; vendor model-change notices; re-test evidence | Outputs changed mid-year with no record of why |
| Listed entity disclosure | Was the move to AI reported as a change in ICFR? | Audit committee papers; CFO certificate under regulation 17(8) | A significant control change was never mentioned |

## What ends up in the report

Most findings belong in the management letter, written specifically: which use, which control, what failed and what you recommend. Whether a deficiency is significant or a material weakness for the section 143(3)(i) opinion remains the auditor’s judgement, made on the same basis as any other control. The audit trail points are different. If AI-posted entries were not captured by an operating edit log for part of the year, that is a fact you may have to report under rule 11(g), and the client should hear it in December, not May.

The [NFRA principles on technology in audit](https://pratikbajoria.com/blog/2026-10-23-ai-tools-for-statutory-audit-in-india-what-nfra-s-2026-principles-mean) cover the auditor’s own tools; this is the client’s side.

## Monday-morning checklist

- Ask in every walkthrough this week: “Does any AI tool prepare, match or post anything here?”
- Build the inventory: input, output, who acts, which system, whose login.
- Sort each use into drafts, proposes or posts; scope IT general controls for anything that posts.
- Ask each reviewer for the exceptions they raised this quarter, then re-perform a sample against source documents.
- Check the integration user ID, whether imported journals hide prior edits, and whether logging can be switched off.
- Ask who can change prompts, rules or models, and see the last change record.
- For listed clients, check whether the move to AI was reported to the audit committee as a change in internal control.

For the wider picture, start from the [AI for Chartered Accountants in India hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india) and the [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india). If you want to see where AI is worth adding to your own practice or finance team, take the [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard), look at the scoped [AI Opportunity Audit](https://pratikbajoria.com/audit), or [book a discovery call](https://pratikbajoria.com/#contact).

## Frequently asked questions

### Does a client’s use of AI change the auditor’s IFC reporting?

Not the reporting requirement, but it changes what you test. Where an AI step sits inside a control over financial reporting, it falls within the section 143(3)(i) opinion. Test the human review around the tool, re-perform a sample of its outputs, and treat any tool that posts entries directly as part of the control, with IT general controls over access and changes.

### Do small private companies need IFC reporting if they use AI?

Under MCA notification G.S.R. 583(E) of 2017, as corrected, clause (i) of section 143(3) does not apply to private companies that are one person or small companies, or that have turnover below ₹50 crore and borrowings below ₹25 crore, provided they have not defaulted in filing financial statements or annual returns. Rule 11(g) audit trail reporting still applies to them.

### Does an AI tool posting entries break the audit trail requirement?

Not automatically. The software must still record an audit trail and edit log for every transaction that cannot be disabled. Problems arise when the tool posts under a shared user ID, when entries are prepared outside the books and imported as one journal, or when the integration account can switch logging off.

## Keep reading in this topic

Part of [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india).

- [AI for Month-End Close in Indian Mid-Market Finance Teams](https://pratikbajoria.com/blog/2026-11-05-ai-for-month-end-close-in-indian-mid-market-finance-teams)
- [AI Agents for Accounting in India: What to Let Them Do Unsupervised](https://pratikbajoria.com/blog/2026-10-27-ai-agents-for-accounting-in-india-what-to-let-them-do-unsupervised)
- [AI Tools for Statutory Audit in India: What NFRA’s 2026 Principles Mean](https://pratikbajoria.com/blog/2026-10-23-ai-tools-for-statutory-audit-in-india-what-nfra-s-2026-principles-mean)
- [AI for Audit Working Papers in India: What a CA Should Automate and What Must Stay Human](https://pratikbajoria.com/blog/2026-09-30-ai-for-audit-working-papers-in-india-what-a-ca-should-automate-and-what-must-stay-human)

Also useful: [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms).

## Sources

- [India Code — The Companies Act, 2013 (sections 134(5)(e) and 143(3)(i))](https://www.indiacode.nic.in/handle/123456789/2114)
- [Ministry of Corporate Affairs — G.S.R. 583(E), 13 June 2017 (exemption to private companies, including section 143(3)(i)), via India Code](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_22_29_00008_201318_1517807327856&filename=Exemption+to+Private+Companies+under+section+462+of+CA%2C+2013.pdf&type=notification)
- [Ministry of Corporate Affairs — G.S.R. 205(E), Companies (Accounts) Amendment Rules, 2021 (audit trail proviso to rule 3(1)), via India Code](https://www.indiacode.nic.in/ViewFileUploaded?file=g.s.r._205%28e%29-company_%28accounts%29_amendment_rules%2C_2021.pdf&path=AC_CEN_22_29_00008_201318_1517807327856%2Frulesindividualfile%2F)
- [Ministry of Corporate Affairs — G.S.R. 206(E), Companies (Audit and Auditors) Amendment Rules, 2021 (rule 11(g)), via India Code](https://upload.indiacode.nic.in/showfile?actid=AC_CEN_22_29_00008_201318_1517807327856&filename=g.s.r._206%28e%29-companies_%28audit_and_auditors%29_amendment_rules%2C_2021..pdf&type=rule)
- [SEBI — Listing Obligations and Disclosure Requirements Regulations, 2015 (amended up to 22 January 2026), regulation 17(8) and Schedule II Part B](https://www.sebi.gov.in/sebi%5Fdata/attachdocs/jun-2026/1780915347745.pdf)
- [NIST — AI 600-1, Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- [NIST — AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft Learn — Audit trail and edit logs for accounting software in India (Dynamics 365 Finance)](https://learn.microsoft.com/en-us/dynamics365/finance/localizations/india/india-audit-trail-edit)

*Disclaimer: this article is general educational commentary from implementation and audit experience. It is not audit, legal or regulatory advice, and it does not replace the Standards on Auditing or ICAI guidance on reporting on internal financial controls and audit trails. Section and rule references are to the Companies Act, 2013, the related MCA rules and notifications as published on India Code, and the SEBI Listing Regulations as amended up to 22 January 2026; check the current texts and any later amendments before scoping an engagement or forming an opinion, and apply your own professional judgement to each client.*

*Educational content; not financial, investment, or legal advice.*

## Related
- [month-end close guide](https://pratikbajoria.com/blog/2026-11-05-ai-for-month-end-close-in-indian-mid-market-finance-teams)
- [AI agents in accounting](https://pratikbajoria.com/blog/2026-10-27-ai-agents-for-accounting-in-india-what-to-let-them-do-unsupervised)
- [AI in audit working papers](https://pratikbajoria.com/blog/2026-09-30-ai-for-audit-working-papers-in-india-what-a-ca-should-automate-and-what-must-stay-human)
- [Tally Prime guide](https://pratikbajoria.com/blog/2026-10-22-ai-for-tally-prime-automating-data-entry-without-losing-control-of-the-books)
- [NFRA principles on technology in audit](https://pratikbajoria.com/blog/2026-10-23-ai-tools-for-statutory-audit-in-india-what-nfra-s-2026-principles-mean)
- [AI for Chartered Accountants in India hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india)
- [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india)
- [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard)
- [All articles](https://pratikbajoria.com/blog)
