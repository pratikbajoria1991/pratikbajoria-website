# AI for Payroll Compliance in Indian CA Firms: A CA’s Decision Rubric for Salary TDS, PF and ESI

> How a CA firm in India can decide what AI may prepare, check or never touch in client payroll compliance, with a decision rubric for salary TDS, PF and ESI.

Canonical: https://pratikbajoria.com/blog/2026-12-28-ai-for-payroll-compliance-in-indian-ca-firms-a-cas-decision-rubric
Last updated: 2026-12-28

CA insights · 2026-12-28 · 7 min read

How a CA firm in India can decide what AI may prepare, check or never touch in client payroll compliance, with a decision rubric for salary TDS, PF and ESI.

Key takeaways

- Use AI in payroll compliance for preparation and checking: standardising inputs, month-on-month change reports, exception lists and reconciliation differences.
- Keep PF, ESI and salary TDS calculations in payroll software or a checked spreadsheet, because the rules are fixed but have exceptions.
- Uploading returns, paying contributions and TDS, and approving changes stay with a named person in the firm.
- Salary registers are personal data. Mask identifiers the task does not need and use a firm-managed business AI account.

A CA firm can use AI in payroll compliance, but only on the preparation side. AI can read attendance sheets, compare this month’s salary register with last month’s, flag joiners, leavers and changed pay components, and draft the variance note a manager reads. The calculation of salary TDS, provident fund and ESI contributions should stay in the payroll software or a checked spreadsheet, and the filing, the payment and the sign-off stay with a named person in the firm.

Payroll repeats every month on a fixed calendar, and every row is about an identifiable employee. A wrong figure reaches someone’s salary credit, PF passbook or tax deduction. So I treat payroll as a good candidate for AI-assisted checking and a poor candidate for AI-made calculations.

## Why payroll compliance needs its own decision

**The rules sit across more than one law.** A monthly payroll run touches salary TDS under income tax, provident fund contributions administered by EPFO, ESI contributions where the establishment is covered, and professional tax in states that levy it. Each has its own portal, format and due date, and a tool that summarises documents well is not automatically reliable at applying four sets of rules to one employee.

**The labour law framework has changed.** The Government of India [made the four Labour Codes effective from 21 November 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463&reg=3&lang=1), rationalising 29 existing labour laws. The release describes single registration, a single licence and a single return. Payroll templates written before that date should be reviewed against the current position, and an AI assistant should not decide which version of a rule applies.

**The data is personal data.** Salary registers carry names, PANs, UANs, bank account numbers and sometimes health or leave details. Section 8(5) of the [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf) makes a data fiduciary responsible for reasonable security safeguards, including where a data processor handles the data on its behalf. My [DPDP client-data rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric) covers which records can go into an AI tool at all.

## Where AI helps in a payroll cycle

- **Input collection.** AI can turn attendance, leave and variable pay sent in different formats into one standard input sheet and list anything it could not read.
- **Month-on-month comparison.** Comparing this month’s register with last month’s shows joiners, exits, pay changes, arrears and one-off payments, as a list for a person to confirm.
- **Exception lists.** Missing UAN or ESI numbers, employees crossing an age or wage threshold, negative net pay, or a deduction that appears for the first time.
- **Reconciliation support.** Matching the payroll register to the PF contribution file, the ESI contribution and the salary TDS working, and listing differences.
- **Drafting.** A variance note to the client, a query about an unclear attendance entry, or a checklist for the reviewer.

Where AI should not be the calculator is the contribution and deduction itself. EPFO’s [present rates of contribution](https://www.epfo.gov.in/wp-content/themes/epfo-child/assets/pdfs/ContributionRate.pdf) show why. The employee share is 12%, or 10% for certain establishments, such as those with fewer than 20 employees. The employer’s share is split between the pension scheme and the fund, contributions are rounded to the nearest rupee for each employee, and the pension contribution is not diverted in specific cases, such as an employee who crosses 58 years of age and stays in service. EPFO’s [wage ceiling note](https://www.epfo.gov.in/wp-content/themes/epfo-child/assets/pdfs/WageCeiling.pdf) puts the ceiling at Rs 15,000 a month from 1 September 2014. These are fixed rules with exceptions, which ordinary software applies the same way every time. A language model may get them right most of the time, and that is not good enough for a statutory deduction.

ESI has its own rates and timing. ESIC’s [contribution page](https://esic.gov.in/contribution) gives the employee’s rate as 0.75% of wages and the employer’s as 3.25%, with effect from 1 July 2019, and says the employer must pay contributions within 15 days of the last day of the calendar month in which they fall due. ESIC notes that rates are revised from time to time, so check the current page.

## The decision rubric

I sort each payroll task into one of three lanes. The lanes are my working classification, not a standard.

Decision rubric for AI in payroll compliance. Lane assignments are my judgement for a typical client engagement.

| Payroll task | Lane | What AI may do | What stays with a person or fixed software |
| --- | --- | --- | --- |
| Collecting attendance, leave and variable pay inputs | AI prepares | Standardise formats, list unreadable or missing entries | Client confirms the input sheet before processing |
| Month-on-month change report | AI prepares | List joiners, leavers, pay changes, arrears and one-off items | Reviewer agrees each change to a client instruction |
| Gross pay, PF, ESI and salary TDS calculation | Fixed software calculates | Nothing in the calculation; AI may recheck totals afterwards | Payroll software or a checked spreadsheet, with the current rates configured |
| Reconciling register to PF, ESI and TDS workings | AI checks | Match records and list differences with the source rows | Reviewer decides how each difference is resolved |
| Employee tax declarations and exemptions | AI checks | List missing proofs and declarations that changed | Reviewer decides whether a claim is allowable |
| Uploading returns, paying contributions and TDS | Human only | Prepare a pre-filing checklist | A named person uploads, pays and keeps the acknowledgement |
| Answering an employee’s or a client’s payroll query | AI drafts | Draft a reply from the approved register | A person checks the figures and sends it |

Two questions decide borderline cases. First, does the task apply a fixed rule to numbers? If yes, use software that applies rules, not a model that predicts text. Second, does the output leave the firm or change a statutory record? If yes, a named person approves it.

## Three payroll situations scored

**A client sends attendance as photos of a handwritten register.** AI can transcribe the register into a sheet and mark entries it is unsure about. The client confirms the sheet. The transcription is preparation, and the confirmation is the control.

**A long-serving employee turns 58 during the month.** The pension contribution treatment changes in specific cases under EPFO’s rules. A model might apply the general rule and miss the exception. The payroll software should handle it, and the reviewer should check that line.

**The PF file total does not match the register.** AI can list the employees whose figures differ and show both source rows. It should not decide which figure is right; the reviewer traces the difference.

## Controls before any payroll file goes into an AI tool

NIST’s [AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) organises AI risk work around four functions: govern, map, measure and manage. Applied to a payroll engagement:

1. **Govern.** Name the partner responsible for AI use in payroll and write down which lanes apply.
2. **Map.** Record which payroll files go into which tool, and which vendor processes them.
3. **Measure.** Run the tool on two or three past months with known results, and count the exceptions it missed.
4. **Manage.** Remove or mask PANs, UANs and bank account numbers where the task does not need them, use a firm-managed business account, and keep a log of inputs, outputs and reviewer.

Check the vendor’s terms for the exact plan you use. OpenAI, for example, says it [does not train on business data by default](https://openai.com/enterprise-privacy/). See the [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india) for more vendor checks. ICAI [deferred SQM 1 and SQM 2](https://www.icai.org/post/announcement-on-deferment-of-effective-date-of-sqm-1-and-sqm-2) on 31 March 2026 and said SQC 1 continues to apply, so keep these controls with the firm’s quality control records.

## Monday-morning checklist

1. List every client for whom the firm processes payroll, and who reviews each one.
2. Put each payroll task into a lane using the rubric above.
3. Check that payroll templates and checklists reflect the Labour Codes position, not only the pre-November 2025 laws.
4. Confirm the PF and ESI rates and ceilings configured in the payroll software against the current EPFO and ESIC pages.
5. Ask the team which AI tools they already use on payroll files, including personal accounts.
6. Pick one client, run the AI change report alongside the normal process for one month, and compare the exception lists.

To see which workflow to test first, start with the [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard). If you want the payroll cycle mapped with your team, see the [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms) or the [AI Opportunity Audit](https://pratikbajoria.com/audit).

## Frequently asked questions

### Can AI calculate PF and ESI contributions for a CA firm’s clients?

I would not use it for that. Contribution rules are fixed but have exceptions, such as the 10% employee rate for certain establishments and the pension treatment for employees who cross 58. Payroll software or a checked spreadsheet applies these consistently. AI is better used to compare months and list exceptions.

### Can a CA firm upload salary registers to a free AI chatbot?

Not without checking the terms and the firm’s data rules. Salary registers contain personal data such as PANs, UANs and bank details. Use a firm-managed business account with suitable terms, and mask identifiers the task does not need.

### Does AI remove the need for a payroll reviewer?

No. AI can prepare inputs, compare months and draft notes, but a named person should approve changes, resolve reconciliation differences and handle filing and payment.

### What changed for payroll under the Labour Codes?

The four Labour Codes became effective from 21 November 2025 and rationalised 29 existing labour laws. The government release describes single registration, a single licence and a single return. Firms should review payroll templates against the current rules and official notifications.

## Sources

- [EPFO: Present rates of contribution](https://www.epfo.gov.in/wp-content/themes/epfo-child/assets/pdfs/ContributionRate.pdf)
- [EPFO: Change of wage limit](https://www.epfo.gov.in/wp-content/themes/epfo-child/assets/pdfs/WageCeiling.pdf)
- [ESIC: Contribution](https://esic.gov.in/contribution)
- [PIB: Government makes the four Labour Codes effective (21 November 2025)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2192463&reg=3&lang=1)
- [MeitY: Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [PIB: Digital Personal Data Protection Rules, 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014)
- [NIST: AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [ICAI: Deferment of effective date of SQM 1 and SQM 2 (31 March 2026)](https://www.icai.org/post/announcement-on-deferment-of-effective-date-of-sqm-1-and-sqm-2)
- [OpenAI: Enterprise privacy](https://openai.com/enterprise-privacy/)

*This article is general educational commentary, not legal, tax or professional advice. EPFO and ESIC rates, the Labour Codes position, the DPDP timeline and ICAI announcements were checked on 28 December 2026 and can change. Check the current text before relying on it.*

## Keep reading in this topic

Part of [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india).

- [Using AI for TDS Reconciliation in Indian CA Firms: From 26AS to Form 168](https://pratikbajoria.com/blog/2026-10-13-using-ai-for-tds-reconciliation-in-indian-ca-firms-from-26as-to-form-168)
- [DPDP Act and AI in CA Firms in India: A Client-Data Decision Rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric)
- [Build vs Buy AI for CA Firms in India: When to Buy, Configure or Build](https://pratikbajoria.com/blog/2026-12-23-build-vs-buy-ai-for-ca-firms-in-india-when-to-buy-configure-or-build)
- [AI Vendor Due Diligence for CA Firms in India: A Partner’s Decision Rubric Before Buying Software](https://pratikbajoria.com/blog/2026-12-21-ai-vendor-due-diligence-for-ca-firms-in-india-a-partners-decision-rubric)

Also useful: [AI Opportunity Audit for CA firms in India](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms).

About the author

**[Pratik Bajoria](https://pratikbajoria.com/about)** is a Chartered Accountant in Kolkata, ex-Big 4 internal audit manager, founder of [Findost](https://findost.io/), and an AI implementation consultant helping Indian CA practices and mid-market finance teams deploy controlled, audit-ready AI workflows.

*Educational content; not financial, investment, or legal advice.*

## Related
- [DPDP client-data rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric)
- [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india)
- [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard)
- [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms)
- [AI Opportunity Audit](https://pratikbajoria.com/audit)
- [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india)
- [Using AI for TDS Reconciliation in Indian CA Firms: From 26AS to Form 168](https://pratikbajoria.com/blog/2026-10-13-using-ai-for-tds-reconciliation-in-indian-ca-firms-from-26as-to-form-168)
- [Build vs Buy AI for CA Firms in India: When to Buy, Configure or Build](https://pratikbajoria.com/blog/2026-12-23-build-vs-buy-ai-for-ca-firms-in-india-when-to-buy-configure-or-build)
- [All articles](https://pratikbajoria.com/blog)
