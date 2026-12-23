# Build vs Buy AI for CA Firms in India: When to Buy, Configure or Build

> How an Indian CA firm can decide whether to buy an AI tool, configure an assistant it already pays for, or build its own, with a seven-question score.

Canonical: https://pratikbajoria.com/blog/2026-12-23-build-vs-buy-ai-for-ca-firms-in-india-when-to-buy-configure-or-build
Last updated: 2026-12-23

CA insights · 2026-12-23 · 7 min read

How an Indian CA firm can decide whether to buy an AI tool, configure an assistant it already pays for, or build its own, with a seven-question score.

Key takeaways

- Most CA firms should buy for GST, TDS and bank data work, configure an assistant for drafting and review notes, and build only small tools around their own method.
- A build needs a named owner, a test set and a maintenance budget. If the firm cannot name the owner, it should not build.
- Models get retired. OpenAI’s deprecation page lists gpt-4o for API shutdown on 14 January 2027, so any tool built on it needs a tested replacement before then.
- Built or bought, the tool should prepare an import file or a draft. A person in the firm posts, files and signs.

For most CA firms in India the answer to build versus buy is a split. Buy for GST, TDS and bank data work. Configure an assistant you already pay for when the job is drafting or review notes. Build only a small tool around a method that is your own, and only when a named person will maintain it.

Partners usually meet this question in one of two ways. A vendor quotes per-seat pricing that looks high for a firm of fifteen people, or an article assistant shows a script that does in a minute what used to take an afternoon. Both make building look cheap. The licence fee and the first working version are the visible costs. The costs that decide the matter come later.

I have a separate [build vs buy framework for founders and finance teams](https://pratikbajoria.com/blog/build-vs-buy-ai-tooling). This article is for a practice, where the data belongs to clients and a partner signs the output.

## The three options, defined for a CA practice

What each option means in practice. This is my working classification, not an industry standard.

| Option | What the firm does | Good fit | Who fixes it when it breaks |
| --- | --- | --- | --- |
| Buy | Licenses a product made for the task | GSTR-2B matching, TDS reconciliation, bank statement conversion, invoice capture | The vendor, under a contract you have read |
| Configure | Adds its own instructions, templates and checklists to a business-grade assistant | First drafts of notice replies, engagement letters, working paper summaries, MIS commentary | The person who owns the instructions |
| Build | Writes and runs its own script or application, often calling a hosted model | A review test or client format that no product covers | The firm, every time |

Configuring is the option partners skip most easily, because it does not look like a project. It is often the right first step. It also shows whether a task is stable enough to be worth building at all.

## Four Indian facts that change the answer

### 1. The GST system is not an open API

GSTN’s [page on GST Suvidha Providers](https://www.gstn.org.in/gsp-ecosystem) says the GST system is not available over the internet for security reasons and that production API endpoints can only be consumed over MPLS lines. Application providers reach taxpayer data through GSPs, and only with the taxpayer’s OTP-based consent. A September 2025 [advisory on GSP and ASP access](https://tutorial.gst.gov.in/downloads/news/taxpayer_advisory_on_transparency_of_data_access_via_gsp_api.pdf) describes giving taxpayers a list of the applications that hold their consent, with an option to revoke it.

So a tool your firm writes will normally work from files someone downloads. That may be fine for a small client list. If you need automatic retrieval across many GSTINs, buy.

### 2. Getting data into Tally is a file format problem

[TallyHelp](https://help.tallysolutions.com/import-data-from-xml-or-json/) says TallyPrime imports Excel and XML from Release 4.0, and JSON from Release 7.0. A small build therefore does not need to write to the books directly. It can produce an import file that a person checks and loads. I explain that control in [AI for Tally Prime data entry](https://pratikbajoria.com/blog/2026-10-22-ai-for-tally-prime-automating-data-entry-without-losing-control-of-the-books).

Where the client is a company, the accounting software must also keep an edit log that cannot be disabled. ICAI’s [implementation guide on audit trail reporting](https://eirc-icai.org/uploads/background_materials/Revised%202024_Implementation%20Guide%20on%20Reporting%20of%20Audit%20Trail%20%281%29_1712114860.pdf) covers what the auditor checks. Do not let any tool, built or bought, work around that log.

### 3. Building moves the data protection work to you

Section 8(5) of the [Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf) makes a data fiduciary responsible for reasonable security safeguards, including for processing done on its behalf by a data processor. The [DPDP Rules, 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014) came with an 18-month phased timeline from November 2025, which puts the main duties in May 2027. A tool you commission this winter will still be running then.

With a bought tool, you check the vendor’s safeguards and put them in a contract. With a build, someone in the firm has to set up access control, logging, backups and deletion. The [DPDP rubric for client data](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric) helps decide which records can go in.

### 4. SQC 1 still applies

ICAI [deferred SQM 1 and SQM 2](https://www.icai.org/post/announcement-on-deferment-of-effective-date-of-sqm-1-and-sqm-2) on 31 March 2026 until a further announcement, and said SQC 1 continues to apply. If a tool supports assurance work, I would keep its purpose, owner, test results and version history with the firm’s quality control records. For a bought product, ask the vendor for its share of that record. For a build, you write all of it.

## The cost most build estimates leave out

Hosted models are withdrawn on the provider’s timetable. OpenAI’s [deprecations page](https://platform.openai.com/docs/deprecations) lists gpt-4o for API shutdown on 14 January 2027, with notice dated 14 October 2026. Anthropic’s [model deprecations page](https://docs.claude.com/en/docs/about-claude/model-deprecations) says it gives at least 60 days’ notice before retiring a publicly released model.

For a CA firm, that notice can land in the middle of a filing deadline. Someone must switch the model, rerun the test files, compare the results and record the approval. A vendor should do this work for a bought product, so ask how it tells customers. In a build it is your work.

Before approving a build, write down an annual figure for each of these lines:

- Hours to build the first version, at the real cost of the people involved.
- Hosting, model usage and any document-reading service.
- Hours to update it when a form, portal file or section number changes.
- Hours to retest it when the model changes.
- Manager hours to check its output, which rarely fall to zero.
- Handover time when the person who wrote it leaves.

Compare the total with the licence fee plus the manager’s checking time on the bought tool. Use your own timesheets. I have not given a typical saving here because I do not have a reliable public figure for Indian CA firms.

## A seven-question score

Give each question 0, 1 or 2. Score one task at a time, not the whole practice.

Build readiness score for one task. The questions and cut-offs are my judgement, not benchmark data.

| Question | 0 points | 1 point | 2 points |
| --- | --- | --- | --- |
| Does a product already do this? | Yes, several | Partly | No, we checked at least three |
| Is the method specific to our firm? | Standard compliance work | Some house rules | It is how we differ |
| Are the rules written down? | In one senior’s head | Partly | A new joiner could follow them |
| How often do the inputs change? | Every return cycle | Yearly | Rarely |
| Do we have past files with known answers? | None | A few | Twenty or more, redacted |
| Who owns it after launch? | Nobody named | One person, no backup | An owner and a backup, with hours set aside |
| What happens if it is wrong? | It reaches a filing or a client | A manager would probably catch it | A routine check always catches it |

- **0 to 6.** Buy, or leave the task manual.
- **7 to 10.** Configure an assistant first and score the task again after a full cycle.
- **11 to 14.** A small build is reasonable, starting with one client.

Two answers override the total. A zero on the first question means buy, because a product already does the job. A zero on ownership means do not build.

## Three tasks scored

These are illustrations, not client cases.

**GSTR-2B matching across forty clients.** Products exist, the method is standard and the inputs change with the portal. The first question scores zero, and that settles it even if you have good past files. Buy, and put the vendor through the [AI vendor due diligence rubric](https://pratikbajoria.com/blog/2026-12-21-ai-vendor-due-diligence-for-ca-firms-in-india-a-partners-decision-rubric) first.

**First drafts of notice replies.** The house style and the review steps are yours, but the software is not. Configure a business assistant with your template and a rule that every section and case citation is checked at source. OpenAI, for example, says it [does not train on business data by default](https://openai.com/enterprise-privacy/). Confirm the terms for the exact plan you use.

**A ledger review test your audit team repeats on every client.** The rules are written, past files exist and a manager reviews each exception. This can score above ten. Keep the arithmetic and the matching in ordinary code, which gives the same result each time. Use the model only to read narrations or draft the query to the client.

## If you build, set these controls first

1. Use a firm-owned account for the code, the hosting and the model. Do not leave them on an employee’s personal login.
2. Keep a test set of redacted files with agreed answers, and rerun it after every change.
3. Give the tool read access only. Its output is a draft or an import file.
4. Log the input file, the model version, the output and the reviewer’s name.
5. Write one page on how to do the task by hand if the tool stops working on a due date.
6. Set a review date and a condition for switching it off.

The [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india) covers these in more detail.

## Monday-morning checklist

1. List the five tasks your team most wants to automate.
2. Score each one with the partner and the manager who reviews that work.
3. Check what your current software and assistant licences already include.
4. Ask who has already written a script or a macro, and which client files it touches.
5. Choose one task, record how long it takes today, and run it as a [90-day pilot](https://pratikbajoria.com/blog/2026-10-07-how-to-run-a-90-day-ai-pilot-in-a-ca-firm-in-india).

To see which workflow to score first, start with the [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard). If you want the list worked through with your team, see the [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms).

## Frequently asked questions

### Should a small CA firm build its own AI tool?

Usually not as a first step. Start with a bought tool for data-heavy work and a configured business assistant for drafting. Consider a small build only when one repeated task is specific to your method, a named person will maintain it, and you have past files to test it against.

### Can a CA firm’s own tool connect directly to the GST system?

Not in the way it connects to an ordinary web API. GSTN says its production API endpoints can only be consumed over MPLS lines, and access runs through GST Suvidha Providers. A firm’s own tool normally works from files downloaded from the portal, or through a GSP or an application provider with the taxpayer’s OTP-based consent.

### Is a custom GPT or a saved project a build?

I treat it as configuring. The vendor runs the software and the firm supplies instructions, templates and reference files. It still needs an owner, a version date and a test set, because a changed instruction can change the output.

### Does building in-house keep client data inside the firm?

Only if every part of the tool runs on systems the firm controls. A tool that calls a hosted model still sends data to that provider. Check the provider’s terms on training, retention and location before any client file goes in.

## Sources

- [GSTN: GST Suvidha Provider ecosystem](https://www.gstn.org.in/gsp-ecosystem)
- [GST portal: Taxpayer advisory on transparency of data access via GSP/ASP (29 September 2025)](https://tutorial.gst.gov.in/downloads/news/taxpayer_advisory_on_transparency_of_data_access_via_gsp_api.pdf)
- [TallyHelp: Import data from JSON or XML into TallyPrime](https://help.tallysolutions.com/import-data-from-xml-or-json/)
- [ICAI: Implementation Guide on Reporting of Audit Trail](https://eirc-icai.org/uploads/background_materials/Revised%202024_Implementation%20Guide%20on%20Reporting%20of%20Audit%20Trail%20%281%29_1712114860.pdf)
- [MeitY: Digital Personal Data Protection Act, 2023](https://www.meity.gov.in/static/uploads/2024/06/2bf1f0e9f04e6fb4f8fef35e82c42aa5.pdf)
- [PIB: Digital Personal Data Protection Rules, 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014)
- [ICAI: Deferment of effective date of SQM 1 and SQM 2 (31 March 2026)](https://www.icai.org/post/announcement-on-deferment-of-effective-date-of-sqm-1-and-sqm-2)
- [OpenAI: API deprecations](https://platform.openai.com/docs/deprecations)
- [Anthropic: Model deprecations](https://docs.claude.com/en/docs/about-claude/model-deprecations)
- [OpenAI: Enterprise privacy](https://openai.com/enterprise-privacy/)

*This article is general educational commentary, not legal, tax or professional advice. Vendor documentation, the DPDP timeline and ICAI announcements were checked on 23 December 2026 and can change. Check the current text before relying on it.*

## Keep reading in this topic

Part of [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india).

- [AI Vendor Due Diligence for CA Firms in India: A Partner’s Decision Rubric Before Buying Software](https://pratikbajoria.com/blog/2026-12-21-ai-vendor-due-diligence-for-ca-firms-in-india-a-partners-decision-rubric)
- [How to Run a 90-Day AI Pilot in a CA Firm in India: A 30/60/90 Playbook](https://pratikbajoria.com/blog/2026-10-07-how-to-run-a-90-day-ai-pilot-in-a-ca-firm-in-india)
- [AI for Tally Prime: Automating Data Entry Without Losing Control of the Books](https://pratikbajoria.com/blog/2026-10-22-ai-for-tally-prime-automating-data-entry-without-losing-control-of-the-books)
- [Build vs Buy AI for Finance Teams in India: A CA’s Decision Framework](https://pratikbajoria.com/blog/build-vs-buy-ai-tooling)

Also useful: [AI Opportunity Audit for CA firms in India](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms).

About the author

**[Pratik Bajoria](https://pratikbajoria.com/about)** is a Chartered Accountant in Kolkata, ex-Big 4 internal audit manager, founder of [Findost](https://findost.io/), and an AI implementation consultant helping Indian CA practices and mid-market finance teams deploy controlled, audit-ready AI workflows.

*Educational content; not financial, investment, or legal advice.*

## Related
- [build vs buy framework for founders and finance teams](https://pratikbajoria.com/blog/build-vs-buy-ai-tooling)
- [AI for Tally Prime data entry](https://pratikbajoria.com/blog/2026-10-22-ai-for-tally-prime-automating-data-entry-without-losing-control-of-the-books)
- [DPDP rubric for client data](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric)
- [AI vendor due diligence rubric](https://pratikbajoria.com/blog/2026-12-21-ai-vendor-due-diligence-for-ca-firms-in-india-a-partners-decision-rubric)
- [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india)
- [90-day pilot](https://pratikbajoria.com/blog/2026-10-07-how-to-run-a-90-day-ai-pilot-in-a-ca-firm-in-india)
- [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard)
- [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms)
- [All articles](https://pratikbajoria.com/blog)
