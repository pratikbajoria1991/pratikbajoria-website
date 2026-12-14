# AI for Budgeting and Rolling Forecasts in Indian Mid-Market Companies: A CA’s Decision Rubric for FY 2027-28

> How Indian mid-market finance teams can use AI for the FY 2027-28 budget and rolling forecasts: what to automate, what stays human, and a CA’s decision rubric.

Canonical: https://pratikbajoria.com/blog/2026-12-14-ai-for-budgeting-and-rolling-forecasts-in-indian-mid-market-companies-a-cas-decision-rubric
Last updated: 2026-12-14

CA insights · 2026-12-14 · 8 min read

How Indian mid-market finance teams can use AI for the FY 2027-28 budget and rolling forecasts: what to automate, what stays human, and a CA’s decision rubric.

Key takeaways

- AI can take over most of the arithmetic and drafting in a budget cycle, but targets, pricing, hiring and capex decisions stay with named people.
- Keep statistical forecasts and generative AI apart: Excel’s FORECAST.ETS is reproducible; a number typed by a chat assistant is not a budget line.
- Excel cannot detect seasonality with less than two cycles of history, so export at least twenty-four months of monthly data before building a baseline.
- Run the rolling forecast as a separate version with an assumption register; never overwrite the board-approved budget.
- For listed companies, SEBI’s Listing Regulations list budgets, capital budgets and their updates in the minimum information placed before the board.

For companies on a 31 March year-end, the FY 2027-28 budget gets built between January and March 2027. This season I expect the same question from almost every finance head I speak to: can AI build the budget and keep a rolling forecast up to date, so the team stops rebuilding spreadsheets every quarter?

My short answer is that AI can take over most of the arithmetic and drafting in a budget cycle, but none of the commitments. A budget is a set of promises that management makes to the board and that the board holds management to. The numbers can be produced faster; the decisions behind them cannot be delegated to a tool. Here is how I would split the work, with a rubric you can take into your January planning meeting.

## What AI is actually good at in a budget cycle

Most budget time goes on mechanical work: pulling ledger history, mapping GL codes to budget lines, rolling forward payroll, rebuilding capex and loan schedules, and writing monthly variance commentary. That is where AI earns its place.

- **Data preparation.** Classifying last year’s ledger into budget lines, flagging one-off items and building the mapping table a reviewer signs off.
- **Baselines.** Producing a statistical starting point for revenue and run-rate costs from monthly history.
- **Scenario plumbing.** Rebuilding the model when a driver changes, so the team can compare a base case with a downside quickly.
- **Commentary drafts.** First drafts of variance explanations above a threshold you set, for a person to correct and approve.

What it is bad at is anything that needs accountability: targets, pricing, hiring, capex choices and what the board is told.

## Two kinds of “AI forecast”, and why you should keep them apart

“AI forecast” usually means one of two very different things, with different controls.

The first is a statistical forecast. Excel’s forecast sheet and the [FORECAST.ETS function](https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41) are a good example. [Microsoft’s documentation](https://support.microsoft.com/en-us/office/create-a-forecast-in-excel-for-windows-22c500da-6da7-45e5-bfdc-60a7062329fd) says the forecast uses the AAA version of the Exponential Smoothing (ETS) algorithm, can output error metrics such as MASE, SMAPE, MAE and RMSE, and cannot identify seasonal components with less than two cycles of history. The function also needs a timeline with a consistent step between dates, and returns an error if it cannot find one. The same data and settings give the same answer, so a reviewer can re-perform it.

The second is a generative assistant asked to “forecast next year’s sales”. [NIST’s Generative AI Profile (NIST AI 600-1)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf) names confabulation, the confident production of false content, as a core risk, and describes automation bias, the tendency to defer too much to automated output. A number from a chat window, with no data file and no method you can repeat, should never become a budget line.

My working rule: use statistical methods for the baseline, use generative AI to prepare data and draft words around the numbers, and let people make the calls in between.

## The decision rubric

Agree this before the cycle starts: what the tools may do, who owns the judgement, and what evidence the reviewer sees.

Decision rubric for AI in budgeting and rolling forecasts. Evaluation framework only; adapt it to your company. Not benchmark data.

| Budget area | Let AI do | Keep with a named person | Evidence to keep | Red flag |
| --- | --- | --- | --- | --- |
| Revenue baseline | Statistical baseline from monthly history; flag seasonality and gaps | Growth targets, new products, pricing | Data extract, method settings, error metrics | Fewer than two seasonal cycles, or a number from a chat prompt |
| Volume and price drivers | Pull drivers from sales MIS and contracts; draft the driver tree | Price increases, customer wins and losses, capacity | Assumption register with owner and source | Driver values with no owner or source |
| Payroll and headcount | Roll forward the register using increments HR supplies | Increment policy and hiring plan | HR-approved inputs; tool access log | Salary registers in an unapproved tool |
| Operating expenses | Classify last year’s ledger; propose run-rate; flag one-offs | Cost decisions and contract renewals | Signed-off GL-to-budget mapping | One-off items rolled into the run-rate |
| Capex and borrowing cost | Build schedules from the approved project list and given rates | Which projects proceed; funding and rate assumptions | Board approval; sanction letters; RBI policy reference | Rate or project list chosen by the tool |
| Working capital and cash | Compute receivable, payable and inventory days; draft the cash bridge | Collection targets and credit terms | Ageing reports used; days workings | Cash forecast that does not tie to P&L and balance sheet |
| Tax line | Lay out the computation in the firm’s own template | Tax positions, provisions, section references | Reviewed computation under the 2025 Act | Unverified section numbers from a model |
| Variance commentary and board pack | Draft commentary above a set threshold | What the board is told; final numbers | Version history; named reviewer | Commentary on a number nobody checked |

Two rows deserve a note. On payroll, salary-level data is personal data; check your tool’s data terms and the approach in my [DPDP client-data rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric) before anyone uploads a salary register. On tax, FY 2027-28 falls under the [Income-tax Act, 2025, which came into force on 1 April 2026](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2248005&lang=1&reg=3), so last year’s computation templates may carry 1961 Act references. My note on [remapping templates to the new Act](https://pratikbajoria.com/blog/2026-11-11-income-tax-act-2025-transition-how-a-ca-firm-can-use-ai-to-remap-templates-safely) covers why model-produced section numbers need checking.

## From annual budget to rolling forecast without losing control

A rolling forecast keeps a forward view, typically the next twelve months, refreshed on a fixed cadence instead of once a year. AI makes the refresh cheap, so it needs rules.

- **Keep the approved budget frozen.** The rolling forecast is a separate version. Actuals are compared with both, and nobody overwrites the board-approved numbers.
- **Run an assumption register.** Every driver, from price increases to collection days, has an owner, a source and a date last changed. The tool can update the arithmetic; only the owner changes the assumption.
- **Take external rates from the source.** The borrowing-cost assumption should come from your sanction letters and the Reserve Bank’s published policy. The [RBI monetary policy page](https://website.rbi.org.in/web/rbi/monetary-policy) lists the resolution of the Monetary Policy Committee meeting of 2 to 4 December 2026. A model’s view of where rates are going is not a source.
- **Tell the board when the plan moves.** For listed companies, regulation 17(7) and Part A of Schedule II of the [SEBI Listing Regulations](https://www.sebi.gov.in/sebi%5Fdata/attachdocs/jun-2026/1780915347745.pdf) list annual operating plans and budgets and any updates, and capital budgets and any updates, in the minimum information to be placed before the board. In my view, a re-forecast that changes the plan materially is the kind of update the board should see, and the same discipline is good practice in unlisted companies.

For governance, I keep it light. The [NIST AI Risk Management Framework](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf) organises the work into four functions, Govern, Map, Measure and Manage. For a finance team that means a named owner for the tools, a list of where AI touches the budget, a monthly forecast-versus-actual check, and a rule for pulling a tool’s output from the pack. If the same tools also feed the monthly close, my [month-end close guide](https://pratikbajoria.com/blog/2026-11-05-ai-for-month-end-close-in-indian-mid-market-finance-teams) sets out the review gates I would reuse.

## Monday-morning checklist

- Fix the budget calendar: who submits what, by when, and the date the board approves FY 2027-28 numbers.
- Export at least twenty-four months of monthly ledger history on a consistent timeline, so a seasonal baseline is possible.
- Agree the GL-to-budget-line mapping once and have a person sign it off before any tool uses it.
- Open an assumption register with an owner and source column, and ban unsourced drivers.
- Decide which rubric rows the team may automate this cycle; start with baselines and commentary drafts.
- Confirm which tools are approved for payroll and customer data, and keep personal data out of everything else.
- Set the rolling forecast cadence and the variance threshold that triggers commentary.
- Book a monthly forecast-versus-actual review, and record the error for each major line.

## Where to start

If you are deciding where AI should sit in your finance team’s planning cycle, take the [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard) first, look at the [AI Opportunity Audit](https://pratikbajoria.com/audit) if you want a workflow-by-workflow review, or [book a discovery call](https://pratikbajoria.com/#contact) to talk through your FY 2027-28 budget process. For the wider picture, see the [AI for Chartered Accountants in India hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india) and my [finance AI ROI rubric](https://pratikbajoria.com/blog/2026-10-12-finance-ai-roi-for-mid-market-companies-in-india-a-cas-decision-rubric).

## Frequently asked questions

### Can AI build our annual budget?

It can build most of the scaffolding: ledger history, GL-to-budget mapping, a statistical baseline, payroll and capex schedules, and draft commentary. It should not set growth targets, pricing, the hiring plan or which projects go ahead. Those are management commitments the board approves and holds people to.

### Is Excel’s forecast function the same as asking ChatGPT for a forecast?

No. Microsoft documents that Excel’s forecast uses the AAA version of the Exponential Smoothing (ETS) algorithm and can report error metrics, so the same data and settings give a result a reviewer can re-perform. A generative assistant can confabulate, which NIST’s Generative AI Profile names as a core risk. Use the statistical method for the baseline and generative AI for preparation and drafting.

### How much history do we need for an AI baseline forecast?

Microsoft’s documentation says Excel cannot identify seasonal components with less than two cycles of history, so for a yearly pattern in monthly data that means at least twenty-four months. FORECAST.ETS also needs a timeline with a consistent step between dates.

### Do listed companies have to show budget updates to the board?

Regulation 17(7) and Part A of Schedule II of the SEBI Listing Regulations include annual operating plans and budgets and any updates, and capital budgets and any updates, in the minimum information to be placed before the board of directors. Check the current text of the regulations for your company.

## Keep reading in this topic

Part of [AI for Chartered Accountants in India: the implementation hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india).

- [Finance AI ROI for Mid-Market Companies in India: A CA’s Decision Rubric](https://pratikbajoria.com/blog/2026-10-12-finance-ai-roi-for-mid-market-companies-in-india-a-cas-decision-rubric)
- [AI for Month-End Close in Indian Mid-Market Finance Teams](https://pratikbajoria.com/blog/2026-11-05-ai-for-month-end-close-in-indian-mid-market-finance-teams)
- [AI for Virtual CFO Services: MIS Packs Clients Actually Read](https://pratikbajoria.com/blog/2026-11-11-ai-for-virtual-cfo-services-mis-packs-clients-actually-read)
- [How Much Should a Mid-Market Finance Team Budget for AI?](https://pratikbajoria.com/blog/2026-09-14-how-much-should-a-mid-market-finance-team-budget-for-ai)

Also useful: [AI implementation for finance teams](https://pratikbajoria.com/ai-implementation-for-finance-teams).

## Sources

- [SEBI — Listing Obligations and Disclosure Requirements Regulations, 2015 (amended up to 22 January 2026), regulation 17(7) and Schedule II Part A](https://www.sebi.gov.in/sebi%5Fdata/attachdocs/jun-2026/1780915347745.pdf)
- [NIST — AI 600-1, Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf)
- [NIST — AI 100-1, Artificial Intelligence Risk Management Framework (AI RMF 1.0)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)
- [NIST — AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft Support — FORECAST.ETS function](https://support.microsoft.com/en-us/office/forecast-ets-function-15389b8b-677e-4fbd-bd95-21d464333f41)
- [Microsoft Support — Create a forecast in Excel for Windows](https://support.microsoft.com/en-us/office/create-a-forecast-in-excel-for-windows-22c500da-6da7-45e5-bfdc-60a7062329fd)
- [Reserve Bank of India — Monetary policy](https://website.rbi.org.in/web/rbi/monetary-policy)
- [PIB (Ministry of Finance) — Income-tax Act, 2025 comes into force from today (1 April 2026)](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2248005&lang=1&reg=3)

*Disclaimer: this article is general educational commentary from finance and audit experience. It is not financial, investment, tax, legal or regulatory advice, and it is not a forecast of any company’s results. References to the SEBI Listing Regulations are to the text amended up to 22 January 2026, and tool behaviour is as described in the vendor’s documentation when this was written; check the current texts and documentation, and apply your own judgement, before relying on any of it for a budget, a board paper or a filing.*

*Educational content; not financial, investment, or legal advice.*

## Related
- [DPDP client-data rubric](https://pratikbajoria.com/blog/2026-10-19-dpdp-act-and-ai-in-ca-firms-in-india-a-client-data-decision-rubric)
- [remapping templates to the new Act](https://pratikbajoria.com/blog/2026-11-11-income-tax-act-2025-transition-how-a-ca-firm-can-use-ai-to-remap-templates-safely)
- [month-end close guide](https://pratikbajoria.com/blog/2026-11-05-ai-for-month-end-close-in-indian-mid-market-finance-teams)
- [free AI Opportunity Scorecard](https://pratikbajoria.com/scorecard)
- [AI Opportunity Audit](https://pratikbajoria.com/audit)
- [AI for Chartered Accountants in India hub](https://pratikbajoria.com/blog/ai-for-chartered-accountants-in-india)
- [finance AI ROI rubric](https://pratikbajoria.com/blog/2026-10-12-finance-ai-roi-for-mid-market-companies-in-india-a-cas-decision-rubric)
- [AI for Virtual CFO Services: MIS Packs Clients Actually Read](https://pratikbajoria.com/blog/2026-11-11-ai-for-virtual-cfo-services-mis-packs-clients-actually-read)
- [All articles](https://pratikbajoria.com/blog)
