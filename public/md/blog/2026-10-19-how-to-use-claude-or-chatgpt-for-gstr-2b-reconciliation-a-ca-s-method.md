# How to Use Claude or ChatGPT for GSTR-2B Reconciliation: A CA’s Method

> A CA’s step-by-step method for GSTR-2B reconciliation with Claude or ChatGPT: what to upload, the prompt structure, IMS actions and the checks before 3B.

Canonical: https://pratikbajoria.com/blog/2026-10-19-how-to-use-claude-or-chatgpt-for-gstr-2b-reconciliation-a-ca-s-method
Last updated: 2026-12-22

CA insights · 2026-10-19 · 7 min read

A prompt alone does not reconcile GSTR-2B. It leaves out the part that decides whether the input tax credit you claim is defensible: what the law says GSTR-2B is for, what the Invoice Management System changes, and which matches a person must check before GSTR-3B goes in.

This is the method I would hand to a senior article assistant in a CA firm. It works with Claude, ChatGPT or Copilot, and it keeps the professional judgement where it belongs.

## Why GSTR-2B is the file that matters

Since 1 January 2022, after clause (aa) was inserted in section 16(2) of the CGST Act, input tax credit can be availed only to the extent communicated in GSTR-2B. CBIC set this out plainly in [Circular No. 193/05/2023-GST](https://gstcouncil.gov.in/sites/default/files/2024-06/circular-cgst-193.pdf). So the reconciliation is not a nice-to-have report. It is the evidence that each rupee of credit in GSTR-3B is backed by a supplier filing.

That changes how you should use AI. The model is a fast matching assistant. It is not the authority on eligibility, blocked credits or time limits, and it should never be the last step before filing.

## Account for IMS before you reconcile

The [GSTN advisory on the Invoice Management System](https://tutorial.gst.gov.in/downloads/news/revised_advisory_on_ims.pdf) explains that a recipient can accept, reject or keep pending each invoice the supplier saves in GSTR-1, IFF or GSTR-1A. Invoices with no action are deemed accepted and move into GSTR-2B. A draft GSTR-2B is generated on the 14th of the following month, and if you act on invoices after that you need to recompute it before filing GSTR-3B.

In practice this means two passes. First, reconcile the purchase register against the IMS dashboard and decide accept, reject or pending. Second, reconcile against the final GSTR-2B you will actually rely on. Comparing against an old 2B download is an easy mistake, so write the download date on the working.

## The step-by-step workflow

- Export the purchase register from Tally, Zoho Books or the client’s ERP as CSV, with supplier GSTIN, invoice number, invoice date, taxable value and each tax head in separate columns.
- Download GSTR-2B (and the IMS view, if you are still deciding actions) from the portal in Excel.
- Clean both files first: remove subtotal rows, standardise dates and strip spaces and prefixes from invoice numbers. Ask the model to do this as a separate step and to show you the rows it dropped.
- Ask for matching on GSTIN plus normalised invoice number first, then on GSTIN plus amount within a small tolerance, and keep the two result sets separate so you can see which matches were fuzzy.
- Request four output tables: exact matches, amount or date differences, in books but not in 2B, and in 2B but not in books.
- Have the model draft supplier follow-up emails for the missing items, but send them yourself.

## A prompt structure that holds up

Good prompts for this work are specific about columns, tolerances and outputs, and they forbid guessing. I write them in this order: describe each file and its columns; state the matching keys and the tolerance; list the output tables; and add two rules: “do not infer missing GSTINs” and “list every row you could not classify”.

Then test the prompt on a month you have already reconciled by hand. If the AI result differs from your manual working, find out why before you trust it on a live month. That one test teaches a team more about the tool’s limits than any training video.

## Copy this prompt

```
I am reconciling a purchase register with GSTR-2B for [month and year].

File 1 (books): supplier GSTIN, supplier name, invoice number, invoice date, taxable value, IGST, CGST, SGST.
File 2 (GSTR-2B): the same fields, downloaded from the GST portal on [date].

Step 1. Clean both files. Remove subtotal rows, standardise dates and strip spaces from GSTINs. For matching only, ignore spaces, slashes, hyphens and leading zeros in invoice numbers. Show every row you removed or changed.
Step 2. Match on GSTIN plus cleaned invoice number. A tax difference of up to ₹[tolerance] counts as matched.
Step 3. For rows still unmatched, suggest matches on GSTIN plus amount. List them separately as "to be checked" and do not count them as matched.
Step 4. Give four tables: matched; amount or date differences; in books but not in 2B; in 2B but not in books.
Step 5. Give row counts and tax totals for each table and show that they add back to both files.

Rules: do not guess missing GSTINs or numbers. List every row you could not classify. Do not decide eligibility.
```

## Worked example with made-up invoices

Four purchase invoices checked against GSTR-2B, with a tolerance of ₹2.

| Invoice | Tax in books | Tax in 2B | Result | What you do |
| --- | --- | --- | --- | --- |
| A/101 | ₹18,000 | ₹18,000 | Matched | Check eligibility, then include |
| B-0045 (B45 in 2B) | ₹9,000 | ₹9,000 | Matched after cleaning the number | Check eligibility, then include |
| C/22 | ₹12,600 | ₹12,060 | ₹540 difference | Check the invoice and ask the supplier |
| D/7 | ₹5,400 | Not there | Missing from 2B | Do not claim yet; follow up |

Books show ₹45,000 of tax. GSTR-2B shows ₹39,060 of it. ₹27,000 is cleanly matched and still needs the eligibility check. C/22 waits for your decision on the difference, and D/7 stays out until it appears in GSTR-2B.

## A supplier follow-up you can copy

```
Subject: Invoice [number] dated [date] not in our GSTR-2B

Dear [name],

Your invoice [number] dated [date] (taxable value ₹[amount], tax ₹[amount]) does not appear in our GSTR-2B for [month]. Please confirm whether you reported it in your GSTR-1 or IFF against our GSTIN [GSTIN], and for which period. If there is an error, please amend it and tell us.

Regards,
[your name]
```

## What must stay with the reviewer

- Eligibility: blocked credits, personal use and the other conditions in section 16 and section 17 are judgements, not matches.
- Fuzzy matches: anything matched on amount alone, or with a changed invoice number, needs a human look at the invoice.
- Rejections in IMS: rejecting an invoice affects the supplier too, so the decision should sit with someone who knows the commercial relationship.
- The final ITC figure in GSTR-3B: a partner or manager should tie it to the reconciliation and sign off.

## Checklist before you file GSTR-3B

- GSTR-2B was recomputed and downloaded again after the last IMS action.
- The four tables add back to both input files.
- Every amount-only match has been checked against the invoice.
- Blocked and ineligible credit has been taken out.
- Differences and missing invoices have a named owner and a follow-up date.
- The reviewer’s name and the date are on the working.

## What may change from April 2027

At its 57th meeting on 8 October 2026, the GST Council [recommended](https://gstcouncil.gov.in/sites/default/files/2026-10/press_release_0.pdf) a mechanism so that the input tax credit availed in GSTR-3B aligns with the credit made available in GSTR-2B, to apply from the April 2027 return. The proposed rules and forms were [put out for public comment](https://static.mygov.in/static/resources/s3fs-public/2026-10/mygov_1793130975_58d46cae.pdf). Check whether they have been notified before you rely on this. If they go ahead, mismatches will need sorting out before the return, which makes an early monthly reconciliation more useful.

## Data protection is part of the method

Purchase registers for proprietors and small firms often contain personal data. The [DPDP Rules, 2025](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014) were notified in November 2025 with a phased timeline, so now is the time to decide which AI accounts may receive client files. Use a business or enterprise plan with training on your data switched off, keep files in firm-controlled storage, and remove fields the matching does not need. My [AI controls checklist for CA firms](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india) has the wider list.

## Frequently asked questions

### Can Claude or ChatGPT do GSTR-2B reconciliation?

They can clean the files, match invoices on GSTIN, invoice number and amount, and produce exception tables quickly. They cannot decide eligibility or replace the reviewer’s sign-off on the ITC claimed in GSTR-3B.

### Why reconcile with GSTR-2B rather than GSTR-2A?

From 1 January 2022, section 16(2)(aa) of the CGST Act limits input tax credit to the extent communicated in GSTR-2B, as CBIC Circular No. 193/05/2023-GST confirms.

### How does IMS affect reconciliation?

Under IMS a recipient accepts, rejects or keeps invoices pending. Deemed-accepted and accepted invoices flow into GSTR-2B. If you act after the draft 2B is generated on the 14th, recompute GSTR-2B before filing GSTR-3B.

### Is it safe to upload client purchase registers to an AI tool?

Only to a firm-approved business account with training on your data switched off and retention settings you have checked. Remove fields the matching does not need, and record which tool processed which client file.

### Will GSTR-3B input tax credit be locked to GSTR-2B?

The GST Council has recommended aligning credit in GSTR-3B with GSTR-2B from the April 2027 return, subject to the final notified rules. The proposed rules and forms were put out for public comment.

## Sources

- [CBIC Circular No. 193/05/2023-GST: ITC only up to the extent communicated in GSTR-2B from 1 January 2022 (section 16(2)(aa))](https://gstcouncil.gov.in/sites/default/files/2024-06/circular-cgst-193.pdf)
- [GSTN: Advisory on the Invoice Management System (IMS) — accept, reject or keep pending before GSTR-2B](https://tutorial.gst.gov.in/downloads/news/revised_advisory_on_ims.pdf)
- [PIB: Government notifies DPDP Rules (14 November 2025)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014)
- [GST Council: recommendations of the 57th meeting, 8 October 2026 (PIB release)](https://gstcouncil.gov.in/sites/default/files/2026-10/press_release_0.pdf)
- [Public consultation note: alternate mechanism for amending liability and ITC in GSTR-3B (MyGov)](https://static.mygov.in/static/resources/s3fs-public/2026-10/mygov_1793130975_58d46cae.pdf)

*Disclaimer: this article is general educational commentary. It is not legal, tax, audit or data-protection advice and does not create an adviser–client relationship. Laws, standards and thresholds change; check the current official text and take professional advice on your facts before acting.*

*Educational content; not financial, investment, or legal advice.*

## Related
- [AI for GST reconciliation without risking client data](https://pratikbajoria.com/blog/2026-09-28-how-indian-ca-firms-can-use-ai-for-gst-reconciliation-without-risking-client-data)
- [AI controls checklist for CA firms in India](https://pratikbajoria.com/blog/ai-controls-checklist-ca-firms-india)
- [Drafting replies to GST and income tax notices with AI](https://pratikbajoria.com/blog/2026-10-12-drafting-replies-to-gst-and-income-tax-notices-with-ai-without-losing-control)
- [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india)
- [Free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard)
- [AI Opportunity Audit: scoped 90-day roadmap](https://pratikbajoria.com/audit)
- [How Can an MSME Collect GST Invoices From Vendors Automatically Without Losing Control?](https://pratikbajoria.com/blog/2026-12-18-how-can-an-msme-collect-gst-invoices-from-vendors-automatically-without-losing-control)
- [All articles](https://pratikbajoria.com/blog)
