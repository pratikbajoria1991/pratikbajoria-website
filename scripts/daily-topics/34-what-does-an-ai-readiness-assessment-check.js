module.exports = {
  title: 'What Does an AI Readiness Assessment Check?',
  seoTitle: 'What Does an AI Readiness Assessment Check? A Plain Guide',
  metaDescription: 'The six things an AI readiness assessment should check in an Indian mid-market company, what you should get at the end, and the red flags to watch for.',
  category: 'AI strategy',
  image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85',
  keywords: ['AI readiness assessment', 'AI readiness assessment India', 'AI readiness checklist mid-market', 'AI readiness assessment report', 'AI readiness DPDP'],
  excerpt: 'A plain guide for Indian mid-market owners: the six areas a real AI readiness assessment checks, what the report should give you, and when to skip it.',
  sources: [
    { title: 'NIST AI Risk Management Framework: the AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' },
    { title: 'PIB: MeitY unveils India AI Governance Guidelines (5 November 2025)', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2186639' }
  ],
  intro: [
    'An AI readiness assessment checks whether your company can run AI safely and usefully before you spend on tools. A good one looks at six things: the business goals AI should serve, the processes it would touch, the state of your data, your systems, your people and ownership, and your controls for risk and personal data. It should end with a ranked list of workflows to start with, the gaps to fix first, and a clear go or wait decision for each.',
    'Many companies start with a tool and look for a problem later. A readiness assessment reverses that order. It is not a test you pass or fail. It is a structured look at where AI would help, what would stop it working, and what to fix first.',
    'This guide is about the company as a whole. If you want to check one workflow, the [Monday Morning Test](/blog/2026-09-29-the-monday-morning-test-for-any-ai-workflow) and the [five workflows to assess first](/blog/2026-12-11-ai-automation-for-small-businesses-five-workflows-to-assess-first) are the better starting points.'
  ],
  sections: [
    {
      heading: '1. Business goals: what AI is meant to change',
      paragraphs: [
        'The first check is whether leadership can name the outcome it wants. “Use AI” is not a goal. “Cut the time to send a quote” or “close the books faster” is. The assessment should write down two or three outcomes, who owns each one, and how you measure them today.',
        'If no one can say how the number is measured now, that is the first gap. You cannot show AI helped without a baseline. The [90-day ROI guide](/blog/2026-12-20-how-do-you-measure-roi-on-an-ai-workflow-in-the-first-90-days) explains how to set one.'
      ]
    },
    {
      heading: '2. Processes: are they stable enough to automate?',
      paragraphs: ['AI works best on work that follows a pattern. The assessment maps the main workflows in sales, support, operations and finance, and asks four questions of each:'],
      bullets: [
        'Is the process written down, or does it live in one person’s head?',
        'Do the inputs arrive in a predictable format?',
        'How many exceptions does it have, and who handles them?',
        'What happens today when it goes wrong?'
      ],
      after: ['A messy process does not rule out AI, but it usually means fixing the process comes first. Automating a broken process only makes the mistakes faster.']
    },
    {
      heading: '3. Data: can AI find and trust what it needs?',
      paragraphs: [
        'This is where most gaps show up. The assessment checks where the data for each workflow lives, whether it is complete, whether the same customer or item has one record or five, and who is allowed to see it.',
        'NIST’s AI Risk Management Framework puts this kind of mapping at the start of its process: its Map function is about understanding the context, the intended use and the data before an AI system is built or bought ([NIST AI RMF Core][1]). In plain terms, know what you are feeding the system before you trust what comes out.'
      ]
    },
    {
      heading: '4. Systems: will AI connect to what you already use?',
      paragraphs: [
        'Most mid-market companies run on a mix of an accounting system, a CRM or spreadsheet, email and WhatsApp. The assessment lists these, checks which can share data through an export or a connection, and notes which ones would need manual copying. That list decides what is realistic in a first pilot and what needs groundwork first.'
      ]
    },
    {
      heading: '5. People and ownership: who will run it after launch?',
      paragraphs: [
        'AI tools need an owner on your side. The assessment checks whether someone has time each week to review outputs and handle exceptions, whether the team that will use the tool has been asked about it, and what training they would need. It also asks who decides when a workflow should be paused.',
        'A missing owner is one of the clearest signs to wait. Without one, a pilot can work in the demo and then fade within weeks. Our guide on [AI governance without a Chief AI Officer](/blog/2026-09-19-ai-governance-for-mid-market-teams-who-do-not-have-a-chief-ai-officer) covers how smaller teams can assign this.'
      ]
    },
    {
      heading: '6. Risk, personal data and controls',
      paragraphs: [
        'The last check is about what could go wrong and who would be affected. The assessment notes which workflows touch customer, employee or patient data, which decisions affect money or people, and where a human must review the output before it goes out.',
        'Two Indian references are useful here. The Digital Personal Data Protection Rules, 2025 were notified on 14 November 2025 with a phased compliance period, and they expect reasonable security safeguards and breach intimation ([PIB DPDP Rules backgrounder][2]). MeitY’s India AI Governance Guidelines, unveiled on 5 November 2025, call for human-centric, transparent and accountable use of AI ([PIB: India AI Governance Guidelines][3]). This is general information, not legal advice. Confirm your own obligations with qualified counsel.'
      ]
    },
    {
      heading: 'What you should get at the end',
      paragraphs: ['A readiness assessment is only useful if it ends in decisions. Ask for these in writing before you start:'],
      bullets: [
        '**A ranked list of workflows**, scored on value, effort and risk.',
        '**A go, fix-first or wait call** for each, with the reason.',
        '**The top gaps**, such as missing data, no owner or no baseline, with who fixes each.',
        '**A first pilot recommendation** with a clear measure of success.',
        '**A simple register** of the AI tools already in use, including the free ones staff use on their own.'
      ],
      after: ['If the report is mostly charts about AI trends, with no named workflows and no owners, it has not done the job.']
    },
    {
      heading: 'Red flags in an AI readiness assessment',
      bullets: [
        'It ends by recommending the assessor’s own product, with no comparison.',
        'It gives you a single readiness score with no breakdown.',
        'It never asks to see real data, only to hear about it.',
        'It skips personal data and controls.',
        'It promises savings figures before any baseline has been measured.'
      ]
    },
    {
      heading: 'Do you need one at all?',
      paragraphs: [
        'Not always. If you have one narrow workflow, a named owner and no personal data involved, you can often go straight to a small pilot. A fuller assessment earns its time when AI would touch several teams, when nobody internally owns it, or when customer or employee data is involved.',
        'You can do a first pass yourself with the [free AI Opportunity Scorecard](/scorecard). If you want an outside view, the [AI Opportunity Audit](/audit) covers the six areas above and ends with a ranked list. Before you sign any proposal that follows, use the [AI automation proposal checklist](/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it).'
      ]
    }
  ],
  faq: [
    { q: 'What is an AI readiness assessment?', a: 'It is a structured review of whether a company can use AI safely and usefully. It checks goals, processes, data, systems, people and controls, and ends with a ranked list of workflows and the gaps to fix first.' },
    { q: 'How is an AI readiness assessment different from an AI audit?', a: 'The terms are often used loosely. A readiness assessment usually looks forward, at whether you are ready to start. An audit of an existing AI system looks back, at whether a system already in use works and is controlled. Ask any provider which one they mean.' },
    { q: 'What is the most common gap an assessment finds?', a: 'Data and ownership gaps come up most often: records spread across several systems, and no one with time to own the AI workflow after launch. Both are fixable, but they should be fixed before a pilot.' },
    { q: 'Does an AI readiness assessment make us DPDP compliant?', a: 'No. It can show which workflows touch personal data and where controls are missing, which helps your compliance work. It does not replace legal advice on the DPDP Act and Rules.' },
    { q: 'Can a small business skip the assessment?', a: 'Often, yes. With one simple workflow, a named owner and no personal data, a small pilot with a clear baseline may be enough.' }
  ],
  related: [
    { title: 'The Monday Morning Test for any AI workflow', url: '/blog/2026-09-29-the-monday-morning-test-for-any-ai-workflow' },
    { title: 'AI automation for small businesses: five workflows to assess first', url: '/blog/2026-12-11-ai-automation-for-small-businesses-five-workflows-to-assess-first' },
    { title: 'What should an AI automation proposal include before you sign it?', url: '/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it' }
  ]
};
