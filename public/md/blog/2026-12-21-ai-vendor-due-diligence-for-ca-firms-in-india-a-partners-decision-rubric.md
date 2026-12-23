# AI Vendor Due Diligence for CA Firms in India: A Partner’s Decision Rubric Before Buying Software

> How Indian CA firm partners can evaluate AI accounting, tax and audit vendors before client data leaves the office: a decision rubric, red flags and a Monday-morning checklist.

Canonical: https://pratikbajoria.com/blog/2026-12-21-ai-vendor-due-diligence-for-ca-firms-in-india-a-partners-decision-rubric
Last updated: 2026-12-21

CA insights · 2026-12-21 · 7 min read

How Indian CA firm partners can evaluate AI accounting, tax and audit vendors before client data leaves the office: a decision rubric, red flags and a Monday-morning checklist.

Key takeaways

- Do not buy an AI accounting or tax tool off a demo on dummy files: verify non-training terms, sub-processors, retention and deletion in writing before client records leave the office.
- Commercial plans from major model providers publish non-training commitments, but vertical AI wrappers only match those guarantees if they use commercial zero-retention APIs and bind themselves in your contract.
- An AWS or Azure ISO 27001 certificate covers the data centre, not the vendor’s application code, prompt logs or support staff access.
- Run a two-week redacted pilot on messy Indian PDFs and Tally exports, and measure manager verification time before signing an annual licence.

Every December and January, partners in Indian CA firms sit through the same round of software demos. An AI GST assistant reconciles a sample purchase register in seconds. An AI audit copilot summarises a clean PDF balance sheet on screen. The salesperson offers an annual subscription discount before the quarter closes, and the temptation is to buy five seats and let managers experiment.

From my years in Big 4 internal audit and now building AI workflows as the founder of Findost, I have seen where that shortcut breaks down. The question is rarely whether a demo looks polished on dummy files. The real question is what happens the moment an article assistant uploads a live client trial balance, a PAN-linked TDS register or a draft board pack into a third-party AI tool whose terms nobody read.

A CA practice extends its confidentiality boundary to every vendor that touches client records. Before you approve an annual licence or connect an AI add-on to your accounting stack, run the vendor through a structured due diligence check. Here is the rubric I use with partners and finance heads in India.

## Why standard SaaS checks miss AI-specific risks

Most firms already check basic SaaS hygiene: uptime, GST invoicing, support hours and Excel exports. AI vendors introduce four risks that ordinary accounting software never had.

- **Model training and silent retention.** Consumer-tier plans often retain prompts and uploaded files to improve models unless a commercial or enterprise agreement explicitly excludes training.
- **Wrapper chains and sub-processors.** Many vertical “AI for CA” tools sit on top of third-party model APIs, OCR engines and vector databases. Your client’s ledger may cross three companies before an answer returns.
- **Unannounced model drift.** A vendor can swap the underlying model overnight. A prompt that categorised ledger narrations reliably in January can start misclassifying entries in March with no visible version change.
- **Unclear deletion on exit.** Deleting a file in the interface does not always remove its embeddings from a search index or its copy from troubleshooting logs.

The [NIST AI Risk Management Framework (AI RMF 1.0)](https://www.nist.gov/itl/ai-risk-management-framework) places third-party AI entities inside an organisation’s Govern and Map responsibilities: you cannot outsource accountability for a system you deploy. Its companion [Generative AI Profile (NIST AI 600-1)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence) highlights data privacy, confabulation and third-party supply-chain exposure. For practices serving SEBI-regulated clients, SEBI’s [Cybersecurity and Cyber Resilience Framework (CSCRF)](https://www.sebi.gov.in/legal/circulars/aug-2024/cybersecurity-and-cyber-resilience-framework-cscrf-for-sebi-regulated-entities-res-_85964.html) formalises third-party cyber-resilience expectations, while its [AI/ML reporting circular](https://www.sebi.gov.in/legal/circulars/jan-2019/reporting-for-artificial-intelligence-ai-and-machine-learning-ml-applications-and-systems-offered-and-used-by-market-intermediaries_41546.html) reinforced maintaining a clear inventory of AI systems in regulated workflows.

## What major model vendors publish — and what wrappers must prove

Direct business plans from foundation-model providers publish clear data terms. [OpenAI’s Enterprise Privacy page](https://openai.com/enterprise-privacy/) states that business and API data is not used to train its models by default. [Microsoft 365 Copilot’s privacy documentation](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) states that prompts and responses remain inside the Microsoft 365 service boundary, inherit tenant permissions and are not used to train foundation models. [Anthropic’s Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms) likewise govern commercial plan data separately from consumer terms.

Where partners get caught out is assuming a vertical AI wrapper inherits those guarantees automatically. It only does if the wrapper uses commercial zero-retention endpoints, discloses its sub-processors in writing and binds itself to the same deletion and non-training clauses in your contract. If a vendor replies “we use bank-grade encryption” instead of sending a Data Processing Agreement (DPA) and sub-processor list, treat that as a stop sign.

## The partner’s AI vendor due diligence rubric

Score every shortlisted tool against these eight areas before a live client file leaves your server.

AI vendor due diligence rubric for Indian CA practices. Evaluation framework only; adapt it to your firm’s risk profile. Not benchmark data.

| Due diligence area | What to verify in writing | Evidence to keep | Walk-away red flag |
| --- | --- | --- | --- |
| Training and retention | Explicit non-training clause for prompts, uploads and outputs; stated log retention window | Signed DPA or commercial terms PDF | Consumer terms or “anonymised training” loophole |
| Sub-processors | Full list of LLM, OCR, hosting and vector-database providers plus notice of changes | Dated sub-processor register | Refusal to name underlying model APIs |
| Residency and support access | Hosting region, encryption and rules on vendor engineers viewing live client files | Architecture note and support policy | Unlogged human review of uploaded PDFs |
| Access and audit logs | Individual staff logins, client-wise workspace isolation, MFA and exportable logs | Sample admin audit-log export | Shared firm login or no upload trail |
| Source grounding | Outputs link back to exact page, invoice number or ledger line for re-performance | Pilot output on redacted firm files | Black-box summaries or uncited tax sections |
| Model-change notice | Advance notice when the vendor swaps the model or extraction pipeline | SLA or written change-notice commitment | Silent model swaps with no changelog |
| Exit and deletion | Open-format export (CSV, JSON, DOCX) plus written deletion certificate on cancellation | Exit clause in subscription contract | Indefinite retention of vector embeddings |
| Independent assurance | Current SOC 2 Type II or ISO/IEC 27001 certificate covering the vendor’s product | Certificate showing scope and validity | Citing AWS’s or Azure’s certificate as their own |

Pair this vendor check with your internal [DPDP Act client-data rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric) and align your client paperwork using my guide to [updating engagement letters for AI use](https://pratikbajoria.com/blog/2026-11-04-updating-engagement-letters-for-ai-use-in-a-ca-firm).

## Run a redacted pilot before signing an annual contract

Never sign a twelve-month contract off a vendor-led screen share. Run a two-week pilot on one narrow workflow—such as vendor invoice extraction or GSTR-2B exception grouping—using redacted files. Measure two things: how long a manager takes to verify and correct the output, and how accuracy holds up on messy Indian PDFs (scanned freight bills, multi-page credit notes and non-standard Tally exports). If you have not yet picked which workflow to pilot first, start with our [90-day AI pilot playbook](https://pratikbajoria.com/blog/2026-10-07-how-to-run-a-90-day-ai-pilot-in-a-ca-firm-in-india) or an [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms).

## Monday-morning checklist

1. **Inventory shadow AI.** Ask every manager and article assistant to list every AI tool used in the last thirty days, including free personal accounts.
2. **Send a one-page vendor questionnaire.** Request the commercial terms, DPA, sub-processor list, retention window and deletion timeline in writing.
3. **Verify assurance scope.** Confirm any ISO 27001 or SOC 2 document names the vendor’s own legal entity and is currently valid.
4. **Test ten messy, redacted files.** Mask client names and PANs, run real edge cases and time the manager’s review.
5. **Assign a named partner owner.** Record who approves prompt edits, reviews quarterly access logs and owns the kill switch.
6. **Start on monthly or quarterly billing.** Survive one real filing cycle and test CSV/DOCX exports before committing to an annual licence.

## Sources

- [NIST — Artificial Intelligence Risk Management Framework (AI RMF 1.0)](https://www.nist.gov/itl/ai-risk-management-framework)
- [NIST — Generative Artificial Intelligence Profile (NIST AI 600-1)](https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence)
- [SEBI — Cybersecurity and Cyber Resilience Framework (CSCRF) for SEBI Regulated Entities (August 2024)](https://www.sebi.gov.in/legal/circulars/aug-2024/cybersecurity-and-cyber-resilience-framework-cscrf-for-sebi-regulated-entities-res-_85964.html)
- [SEBI — Reporting for AI and ML applications and systems offered and used by market intermediaries (January 2019)](https://www.sebi.gov.in/legal/circulars/jan-2019/reporting-for-artificial-intelligence-ai-and-machine-learning-ml-applications-and-systems-offered-and-used-by-market-intermediaries_41546.html)
- [OpenAI — Enterprise Privacy](https://openai.com/enterprise-privacy/)
- [Microsoft Learn — Data, Privacy, and Security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Anthropic — Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms)

## Frequently asked questions

### Is a vendor’s “we do not train on your data” email enough for a CA firm?

No. A sales email does not override click-through consumer terms. Require the non-training and retention commitment inside the commercial terms or a signed DPA, plus the sub-processor list.

### Can a CA firm rely on a cloud provider’s ISO 27001 certificate?

No. AWS, Azure or Google Cloud certifications cover the data centre, not the vendor’s application code, prompt logs or support access. Check for assurance covering the vendor’s own product.

### Should a CA firm buy an annual AI subscription for a discount?

Not before the tool survives one real filing or close cycle on monthly or quarterly billing, with timed manager verification and tested open-format exports.

## Keep reading in this topic

Part of [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india).

- [DPDP Act and AI in CA Firms in India: A Client-Data Decision Rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric)
- [Updating Engagement Letters for AI Use in a CA Firm](https://pratikbajoria.com/blog/2026-11-04-updating-engagement-letters-for-ai-use-in-a-ca-firm)
- [ChatGPT, Copilot or Gemini? How a CA Firm in India Should Choose an AI Assistant](https://pratikbajoria.com/blog/2026-10-05-chatgpt-vs-copilot-vs-gemini-how-a-ca-firm-in-india-should-choose-an-ai-assistant)
- [AI Governance for Indian Companies and CA Firms Without a Chief AI Officer](https://pratikbajoria.com/blog/2026-09-19-ai-governance-for-mid-market-teams-who-do-not-have-a-chief-ai-officer)
- [Build vs Buy AI for CA Firms in India: When to Buy, Configure or Build](https://pratikbajoria.com/blog/2026-12-23-build-vs-buy-ai-for-ca-firms-in-india-when-to-buy-configure-or-build)

Also useful: [AI Opportunity Audit for CA firms in India](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms).

About the author

**[Pratik Bajoria](https://pratikbajoria.com/about)** is a Chartered Accountant in Kolkata, ex-Big 4 internal audit manager, founder of [Findost](https://findost.io/), and an AI implementation consultant helping Indian CA practices and mid-market finance teams deploy controlled, audit-ready AI workflows.

*Educational content; not financial, investment, or legal advice.*

## Related
- [DPDP Act client-data rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric)
- [updating engagement letters for AI use](https://pratikbajoria.com/blog/2026-11-04-updating-engagement-letters-for-ai-use-in-a-ca-firm)
- [90-day AI pilot playbook](https://pratikbajoria.com/blog/2026-10-07-how-to-run-a-90-day-ai-pilot-in-a-ca-firm-in-india)
- [AI Opportunity Audit for CA firms](https://pratikbajoria.com/ai-opportunity-audit-for-ca-firms)
- [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india)
- [ChatGPT, Copilot or Gemini? How a CA Firm in India Should Choose an AI Assistant](https://pratikbajoria.com/blog/2026-10-05-chatgpt-vs-copilot-vs-gemini-how-a-ca-firm-in-india-should-choose-an-ai-assistant)
- [AI Governance for Indian Companies and CA Firms Without a Chief AI Officer](https://pratikbajoria.com/blog/2026-09-19-ai-governance-for-mid-market-teams-who-do-not-have-a-chief-ai-officer)
- [Build vs Buy AI for CA Firms in India: When to Buy, Configure or Build](https://pratikbajoria.com/blog/2026-12-23-build-vs-buy-ai-for-ca-firms-in-india-when-to-buy-configure-or-build)
- [All articles](https://pratikbajoria.com/blog)
