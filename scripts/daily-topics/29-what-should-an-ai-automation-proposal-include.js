module.exports = {
  title: 'What Should an AI Automation Proposal Include Before You Sign It?',
  seoTitle: 'AI Automation Proposal Checklist: 9 Things to Check First',
  metaDescription: 'Before you sign an AI automation proposal, check scope, baseline, data access, human review, acceptance tests, ownership and exit terms. A plain checklist.',
  category: 'AI implementation',
  image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=85',
  keywords: ['AI automation proposal checklist', 'AI automation contract India', 'how to evaluate an AI vendor proposal', 'AI implementation proposal', 'DPDP data processor contract'],
  excerpt: 'A plain checklist for Indian business owners: the nine things an AI automation proposal should spell out before you sign, and the red flags that mean you should wait.',
  sources: [
    { title: 'The Digital Personal Data Protection Act, 2023 (India Code)', url: 'https://www.indiacode.nic.in/bitstream/123456789/22037/2/a2023-22.pdf' },
    { title: 'PIB: MeitY unveils India AI Governance Guidelines (5 November 2025)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639' },
    { title: 'NIST AI Risk Management Framework: the AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' }
  ],
  intro: [
    'A good AI automation proposal names one workflow, measures where it stands today, says exactly what data the tool will read and change, shows where a person reviews the output, defines how you will test it before go-live, and tells you what you keep if the contract ends.',
    'If any of those six things is missing, ask for it in writing before you sign.'
  ],
  sections: [
    {
      heading: 'Why the proposal matters more than the demo',
      paragraphs: [
        'Most AI automation deals in India are sold on a demo. The demo shows the happy path: a clean invoice, a polite customer query, a lead that fills every field. Your real workflow has scanned PDFs, half-filled forms and exceptions that nobody wrote down. The proposal is the only document that decides who handles those cases, who pays when something breaks, and what “done” means.',
        'I read proposals the way I read any commercial contract as a Chartered Accountant: what is promised, what is measured, and what happens when it goes wrong. The checklist below follows that order.'
      ]
    },
    {
      heading: '1. One named workflow, with a start and an end',
      paragraphs: [
        'The scope should name the workflow in your own words, such as “vendor invoice received by email to entry posted in Tally”, and say where it starts and stops. “AI for the finance team” is not a scope. If the proposal covers several workflows, each should have its own line, price and acceptance test.'
      ]
    },
    {
      heading: '2. A baseline measured before work starts',
      paragraphs: [
        'Ask the vendor to record how the workflow performs today: time per item, error rate, items per month, or turnaround time. Without a baseline, nobody can prove the automation saved anything. The baseline should be agreed in writing and measured on your data, not on an industry average.'
      ]
    },
    {
      heading: '3. Exactly what data the tool will read, store and change',
      paragraphs: [
        'The proposal should list every system the automation connects to, whether it can only read or can also write, where the data is stored, and which outside AI services it calls. If personal data of customers, patients or staff passes through the tool, this matters legally. Under the Digital Personal Data Protection Act, 2023, a data fiduciary may involve a data processor to handle personal data on its behalf “only under a valid contract” ([DPDP Act, section 8(2)][1]). Your proposal or the contract behind it should cover that. This is general information, not legal advice; confirm your obligations with your own counsel.'
      ]
    },
    {
      heading: '4. Where a person reviews the output',
      paragraphs: [
        'Every proposal should mark the points where a human checks or approves the AI’s work, especially for anything that moves money, changes a customer record or sends a message in your name. India’s AI Governance Guidelines, unveiled by MeitY in November 2025, put human-centricity and accountable deployment at the centre ([PIB, MeitY AI Governance Guidelines][2]). In a proposal, that becomes a simple table: step, who reviews, and what happens if they reject it.'
      ]
    },
    {
      heading: '5. Acceptance tests on your real cases',
      paragraphs: [
        'Agree before signing how you will test the automation and what result counts as a pass. A useful test set includes normal cases and the awkward ones: a blurred scan, a duplicate invoice, a customer who writes in Hinglish. Tie the final payment milestone to passing these tests, not to a go-live date.'
      ]
    },
    {
      heading: '6. What happens when it is wrong',
      paragraphs: [
        'AI tools make mistakes, and the proposal should say how errors are caught, logged and fixed. Look for an exception queue, an error log you can see, a response time for fixes, and a manual fallback if the tool is switched off. NIST’s AI Risk Management Framework describes risk management as something that “should be continuous, timely, and performed throughout the AI system lifecycle” ([NIST AI RMF Core][3]). A proposal that ends at go-live leaves that work to you.'
      ]
    },
    {
      heading: '7. Who owns what',
      paragraphs: [
        'The proposal should state who owns the workflow design, prompts, configuration, integration code and the data produced. You do not always need to own the vendor’s underlying platform, but you should own your process documentation and your data, and be able to export both.'
      ]
    },
    {
      heading: '8. Every cost line, including running costs',
      paragraphs: [
        'Ask for setup fees, monthly fees, per-use charges from AI model providers, and the cost of changes after go-live, shown separately. Running costs often depend on volume, so ask the vendor to show the calculation using your own monthly volumes from the baseline.'
      ]
    },
    {
      heading: '9. An exit plan',
      paragraphs: [
        'If you stop the contract, what do you keep? A good proposal promises handover documentation, access credentials, an export of your data and configuration, and a short transition period. If the answer is “you lose everything”, treat that as part of the price.'
      ]
    },
    {
      heading: 'Red flags that mean you should wait',
      bullets: [
        'A promised saving or accuracy figure with no baseline behind it.',
        'No mention of where your data goes or which AI services see it.',
        'Payment tied to go-live rather than to passing agreed tests.',
        'No human review step for payments, customer messages or record changes.',
        'Support described only as “ongoing support”, with no response time or scope.',
        'No exit clause, or an exit that leaves you without documentation or data.'
      ]
    },
    {
      heading: 'A simple way to use this checklist',
      paragraphs: [
        'Print the nine points and mark each one in the proposal as clear, vague or missing. Send the vague and missing items back to the vendor as written questions. A vendor who answers them clearly is usually one you can work with. If you are still choosing between an agency and an independent consultant, the [guide to choosing an AI automation agency or consultant in India](/blog/2026-10-28-ai-automation-agency-vs-consultant-in-india-how-to-choose) covers that decision, and the article on [managed AI transformation versus a one-off project](/blog/2026-12-16-managed-ai-transformation-when-is-it-better-than-a-one-off-ai-project) explains which engagement model to ask for.',
        'To rank which workflow deserves a proposal first, try the [free AI Opportunity Scorecard](/scorecard). If you want an independent read of a proposal you already have, the [AI Opportunity Audit](/audit) starts there.'
      ]
    }
  ],
  faq: [
    { q: 'What should an AI automation proposal include?', a: 'It should name one workflow with a clear start and end, record a baseline of current performance, list the data and systems the tool will read and change, mark human review points, define acceptance tests on your real cases, explain how errors are handled, state ownership, show every cost line and include an exit plan.' },
    { q: 'Should I pay an AI automation vendor upfront?', a: 'A part payment at the start is common, but link the larger share to milestones you can verify, especially passing agreed acceptance tests on your own data, rather than to a go-live date alone.' },
    { q: 'How do I compare two AI automation proposals?', a: 'Compare them on the same nine points: scope, baseline, data access, human review, acceptance tests, error handling, ownership, total cost using your own volumes, and exit terms. A cheaper proposal that leaves several points vague often costs more later.' },
    { q: 'Do I need a data processing agreement with an AI automation vendor?', a: 'If the vendor handles personal data of your customers, patients or staff on your behalf, the DPDP Act, 2023 expects that to happen under a valid contract. Ask your counsel whether your proposal and contract cover this.' }
  ],
  related: [
    { title: 'AI Automation Agency vs Consultant in India: How to Choose', url: '/blog/2026-10-28-ai-automation-agency-vs-consultant-in-india-how-to-choose' },
    { title: 'Managed AI Transformation: When Is It Better Than a One-Off AI Project?', url: '/blog/2026-12-16-managed-ai-transformation-when-is-it-better-than-a-one-off-ai-project' },
    { title: 'AI Opportunity Audit', url: '/audit' }
  ]
};
