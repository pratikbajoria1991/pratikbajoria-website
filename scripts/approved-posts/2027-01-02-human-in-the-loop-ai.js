module.exports = {
  title: 'What Is Human-in-the-Loop AI, and Where Must a Person Stay in the Loop?',
  seoTitle: 'Human-in-the-Loop AI: Where a Person Must Stay in the Loop',
  metaDescription: 'A plain guide for Indian business owners on human-in-the-loop AI: what it means, the four kinds of step that need a person, and how to design review that works.',
  category: 'AI leadership',
  image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=85',
  keywords: ['human in the loop AI', 'human-in-the-loop meaning', 'AI human oversight', 'automation bias', 'AI review workflow India'],
  excerpt: 'Human-in-the-loop AI means a named person checks, approves or can stop what an AI system does before it counts. Here is where that person must stay, and how to set it up so the review is real.',
  sources: [
    { title: 'EU AI Act Service Desk (European Commission): Article 14, Human oversight', url: 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-14' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' },
    { title: 'NIST AI Risk Management Framework: the AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'PIB: MeitY unveils India AI Governance Guidelines (5 November 2025)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639' }
  ],
  intro: [
    'Human-in-the-loop AI is a workflow where the AI drafts, sorts or suggests, and a named person checks, approves or can stop the result before it takes effect. A person should stay in the loop wherever a step moves money, changes what a customer or employee receives, uses personal data in a new way, or cannot be undone. Everything else can usually run with sampling and exception review instead of line-by-line approval.'
  ],
  sections: [
    {
      heading: 'What human-in-the-loop actually means',
      paragraphs: [
        'The phrase gets used loosely, so it helps to separate three set-ups. In the first, a person approves every output before it goes anywhere. In the second, the AI acts on its own but a person reviews a sample and every exception. In the third, the AI acts and nobody looks unless something breaks. Only the first two are human-in-the-loop in any useful sense. The third is automation with a hope attached.',
        'The important word is *effective*. The EU AI Act, which applies to high-risk systems in Europe but is a useful reference anywhere, says such systems must be designed so they “can be effectively overseen by natural persons”, and asks that the people doing the oversight stay aware of “automatically relying or over-relying on the output”, which it calls automation bias [(EU AI Act Service Desk, Article 14)][1]. A reviewer who clicks Approve on forty drafts in four minutes is in the loop on paper only.'
      ]
    },
    {
      heading: 'The four kinds of step where a person must stay',
      paragraphs: [
        'You do not need a person on every step. You need one on the steps where a wrong output is expensive, visible or permanent. In most Indian MSMEs and mid-market companies, those fall into four groups.'
      ],
      bullets: [
        '**Money moves:** payments, refunds, credit notes, discounts beyond a set limit, vendor master changes and anything that changes a bank account detail.',
        '**Customer- or employee-facing decisions:** rejecting a claim, changing a price, cancelling an order, a hiring shortlist, a warning letter or a payroll change.',
        '**New uses of personal data:** sending customer or patient records to a new tool, merging lists, or using data for a purpose people were not told about.',
        '**Steps you cannot undo:** sending a message to a full customer list, filing with a government portal, deleting records or publishing anything public.'
      ],
      after: [
        'The data point matters more now in India. The Digital Personal Data Protection Rules, 2025 were notified on 13 November 2025, with phased compliance, and they expect data fiduciaries to keep reasonable security safeguards [(PIB backgrounder on the DPDP Rules)][2]. A person who approves any new use of personal data is the simplest control you can show. This is general information, not legal advice; confirm your own obligations with counsel.'
      ]
    },
    {
      heading: 'Where the AI can usually run on its own',
      paragraphs: [
        'The other side of the rule is just as useful. Tasks that are reversible, internal and easy to check can run with light oversight: tagging incoming emails, first-draft replies a person will edit anyway, extracting fields from invoices into a review queue, summarising meeting notes, or flagging duplicates in a customer list. For these, a weekly sample and a clear way to report errors is usually enough.',
        'A good test is to ask what happens if the AI gets one item wrong and nobody notices for a week. If the answer is “a small correction”, light oversight is fine. If the answer involves a customer, a regulator, a bank or an employee, keep a person on the step.'
      ]
    },
    {
      heading: 'How to design review that actually works',
      paragraphs: [
        'Most human-in-the-loop set-ups fail quietly. The reviewer gets too many items, the tool makes approving easier than checking, and after a month the review is a formality. Five design choices prevent that.'
      ],
      bullets: [
        '**Name one reviewer per step.** “The finance team” is not a reviewer. A named person with time set aside is.',
        '**Show the reviewer the source, not just the output.** The invoice next to the extracted fields, the customer’s message next to the draft reply.',
        '**Send only what needs judgement.** Let the AI clear routine items and route low-confidence, high-value or unusual items to the person, so attention goes where it matters.',
        '**Record what the reviewer changed.** Corrections tell you whether the AI is improving and give you an audit trail if anyone asks later.',
        '**Keep a stop switch and a manual fallback.** The reviewer should be able to pause the workflow and fall back to the old way the same day.'
      ],
      after: [
        'This matches how the main frameworks describe oversight. NIST’s AI Risk Management Framework treats risk management as continuous across the AI system’s lifecycle, not a one-time check [(NIST AI RMF Core)][3]. India’s AI Governance Guidelines, unveiled by MeitY on 5 November 2025, put human-centricity and accountable deployment at the centre [(PIB: India AI Governance Guidelines)][4].'
      ]
    },
    {
      heading: 'A simple way to map your own workflows',
      paragraphs: [
        'List each AI workflow you run or plan to run. For each step, write down three things: what the AI does, who checks it, and what happens if it is wrong. Any step that touches the four groups above and has no named checker is your first fix. Any step that has a checker but no record of what they changed is your second.',
        'If you already run AI agents in accounts, the [guide to what accounting agents can do unsupervised](/blog/2026-10-27-ai-agents-for-accounting-in-india-what-to-let-them-do-unsupervised) goes deeper on finance steps. For customer-facing work, see the [human review playbook for e-commerce support](/blog/2026-12-13-ai-customer-support-automation-for-indian-e-commerce-a-human-review-playbook). To keep the review design from disappearing when staff change, the [guide to documenting an AI workflow](/blog/2026-12-30-how-do-you-document-an-ai-workflow-so-it-survives-staff-turnover) shows what to write down. You can rank your workflows with the [free AI Opportunity Scorecard](/scorecard), or ask for an outside view through the [AI Opportunity Audit](/audit).'
      ]
    }
  ],
  faq: [
    { q: 'What is human-in-the-loop AI in simple terms?', a: 'It is an AI workflow where a named person checks, approves or can stop the AI’s output before it takes effect. The AI does the routine work; the person keeps the judgement on steps that matter.' },
    { q: 'Does every AI workflow need a human in the loop?', a: 'No. Steps that are internal, reversible and easy to check can run with sampling and exception review. Keep a person on steps that move money, affect customers or employees, use personal data in a new way, or cannot be undone.' },
    { q: 'What is automation bias?', a: 'It is the habit of trusting an AI’s output without checking it properly, especially when the AI is usually right. Showing reviewers the source material and sending them fewer, higher-value items helps reduce it.' },
    { q: 'Is human review required by law in India?', a: 'India has no single rule that requires human review of every AI output. The DPDP Act and Rules set duties around personal data, and sector rules may add more. Treat this article as general information and confirm your obligations with qualified counsel.' },
    { q: 'How do I know if my reviewers are actually checking?', a: 'Record what they change. If the correction rate is near zero for weeks while errors still reach customers, the review has become a formality and the workflow needs redesign.' }
  ],
  related: [
    { title: 'AI agents for accounting in India: what to let them do unsupervised', url: '/blog/2026-10-27-ai-agents-for-accounting-in-india-what-to-let-them-do-unsupervised' },
    { title: 'AI customer support automation for Indian e-commerce: a human review playbook', url: '/blog/2026-12-13-ai-customer-support-automation-for-indian-e-commerce-a-human-review-playbook' },
    { title: 'How do you document an AI workflow so it survives staff turnover?', url: '/blog/2026-12-30-how-do-you-document-an-ai-workflow-so-it-survives-staff-turnover' }
  ]
};
