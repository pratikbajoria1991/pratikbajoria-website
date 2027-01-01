module.exports = {
  title: 'How Can Distributors Automate Dealer Stock and Secondary-Sales Reporting?',
  seoTitle: 'How Distributors Can Automate Dealer Stock and Secondary-Sales Reporting',
  metaDescription: 'A practical guide for Indian distributors: how to collect dealer stock and secondary-sales data automatically, where AI helps, and which checks must stay with a person.',
  category: 'Workflow automation',
  image: 'https://images.unsplash.com/photo-1494412519320-aa613dfb7738?w=1200&q=85',
  keywords: ['secondary sales reporting automation', 'dealer stock reporting', 'distributor automation India', 'secondary sales AI', 'distributor management workflow'],
  excerpt: 'A plain guide for Indian distributors on automating dealer stock and secondary-sales reports: what to collect, how to collect it, where AI helps and what a person must still check.',
  sources: [
    { title: 'WhatsApp Business Messaging Policy', url: 'https://whatsappbusiness.com/policy/' },
    { title: 'NIST AI Risk Management Framework: the AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' }
  ],
  intro: [
    'Yes, a distributor can automate most of dealer stock and secondary-sales reporting, but only the collecting, cleaning and summarising. Start by fixing one standard format for what each dealer reports, collect it through a channel dealers already use (a simple form, a WhatsApp message or an export from their billing software), let software match it against your own primary sales, and keep a person reviewing the gaps before any number goes to the brand or drives a scheme payout.'
  ],
  sections: [
    {
      heading: 'Why this report is hard in the first place',
      paragraphs: [
        'Primary sales are easy to see because they sit in your own books: what you billed to each dealer or retailer. Secondary sales, what those dealers sold onward, and the stock they still hold, sit in their books, not yours. So every month someone in your office phones dealers, chases spreadsheets in different layouts, retypes numbers and builds a report the brand asks for, often the night before it is due.',
        'That manual work causes three problems. The report is late, so stock decisions are made on old numbers. Figures are inconsistent because each dealer names products and units differently. And scheme or incentive claims that depend on secondary sales are hard to verify, which invites disputes with both the brand and the dealer.'
      ]
    },
    {
      heading: 'What to standardise before you automate anything',
      paragraphs: [
        'Automation only works on a fixed format. Agree a short template with your dealers and keep it the same every month.'
      ],
      bullets: [
        'Dealer code and reporting period.',
        'Product code that matches your item master, not the dealer’s own name for it.',
        'Opening stock, quantity received from you, quantity sold, closing stock.',
        'Unit of measure (cases, pieces or kilograms), stated once and never mixed.'
      ],
      after: [
        'If you skip this step, any tool you buy will spend its time guessing, and you will spend yours correcting the guesses.'
      ]
    },
    {
      heading: 'How to collect the data automatically',
      paragraphs: [
        'Pick the channel that asks the least of the dealer. A dealer who already runs billing software can send a scheduled export. A smaller dealer may prefer a short web form or a WhatsApp message with a fixed set of fields. Many distributors use a mix, and that is fine as long as everything lands in one place in the same format.',
        'If you use WhatsApp, follow its rules. The WhatsApp Business Messaging Policy says you may only contact people who have given you their number and have opted in to receive messages from you, and it suggests taking opt-in by message category with a clear way to opt out ([WhatsApp Business Messaging Policy][1]). A monthly stock reminder is a category dealers should agree to up front. The [WhatsApp order updates guide](/blog/2026-12-21-can-whatsapp-automate-order-updates-for-an-indian-msme-and-where-are-the-limits) covers the limits of WhatsApp in more detail.'
      ]
    },
    {
      heading: 'Where AI helps, and where it should not decide',
      bulletsLast: true,
      paragraphs: [
        'AI is useful for the messy middle of this process. It can read a photo of a handwritten stock sheet or a PDF from a dealer, map the dealer’s product names to your item codes, flag rows where closing stock does not equal opening stock plus receipts minus sales, and write a first draft of the monthly summary for the brand.',
        'It should not be the final word on numbers that move money. If secondary sales decide a scheme payout, a dealer margin or a stock return, a person should check the flagged rows and sign off. NIST’s AI Risk Management Framework treats human oversight and ongoing monitoring as part of managing AI risk across the system’s life, not a one-time step ([NIST AI RMF Core][2]). In practice, let the software do the matching and flagging, and let your accounts or sales-ops person approve.'
      ],
      bullets: [
        '**Let software do:** collecting files, reading formats, matching product codes, checking that stock adds up, drafting the summary.',
        '**Keep with a person:** approving exceptions, confirming scheme and incentive figures, anything sent to the brand as final.'
      ]
    },
    {
      heading: 'A simple monthly flow',
      paragraphs: [],
      bullets: [
        'On a fixed date, dealers get a reminder and send their figures through their chosen channel.',
        'Software converts every submission into your standard format and matches product codes.',
        'It compares each dealer’s receipts with what you actually billed them, and flags differences.',
        'A person reviews the flagged rows, calls the dealer where needed, and approves.',
        'The approved data feeds the stock and secondary-sales report for the brand and your own reorder planning.'
      ],
      after: [
        'The same discipline applies upstream. The [purchase order to payment guide](/blog/2026-12-27-how-do-you-automate-purchase-order-to-payment-in-a-manufacturing-msme) shows how to match documents before money moves.'
      ]
    },
    {
      heading: 'Dealer data is still personal data',
      paragraphs: [
        'Many dealers and retailers are sole proprietors, so their names, phone numbers and sales details can be personal data. The Digital Personal Data Protection Rules, 2025 expect data fiduciaries to keep reasonable security safeguards and to inform affected people about breaches ([PIB DPDP Rules backgrounder][3]). Know which tools hold dealer data, who can see it, and how long you keep it. This is general information, not legal advice; confirm your obligations with your own counsel.'
      ]
    },
    {
      heading: 'How to start',
      paragraphs: [
        'Choose your ten largest dealers and run the flow for one month alongside your current process. Compare the two reports and note where the automated one was faster or where it missed something. Then extend it to the rest.',
        'You can check whether this workflow should come first with the [free AI Opportunity Scorecard](/scorecard). For more on choosing workflows, see [workflow automation for mid-market companies](/workflow-automation-with-ai-for-mid-market). If you want an outside view, the [AI Opportunity Audit](/audit) ranks your workflows before you spend on tools.'
      ]
    }
  ],
  faq: [
    { q: 'What is secondary-sales reporting for a distributor?', a: 'It is the report of what your dealers or retailers sold onward to their customers in a period, usually with the stock they still hold. Brands use it to see real demand, not just what was shipped to the distributor.' },
    { q: 'Can dealer stock reports be automated without new software for dealers?', a: 'Often, yes. Dealers can send a billing-software export, fill a short form or reply in a fixed WhatsApp format. Your side does the conversion and matching, so dealers change little.' },
    { q: 'Should AI calculate scheme or incentive payouts from secondary sales?', a: 'AI can prepare the figures and flag mismatches, but a person should review and approve anything that decides a payout, a margin or a return.' },
    { q: 'Is dealer information covered by India’s data protection law?', a: 'It can be. Where a dealer is an individual or sole proprietor, their details may be personal data under the DPDP Act and Rules. Confirm your obligations with qualified counsel.' }
  ],
  related: [
    { title: 'How Do You Automate Purchase Order to Payment in a Manufacturing MSME?', url: '/blog/2026-12-27-how-do-you-automate-purchase-order-to-payment-in-a-manufacturing-msme' },
    { title: 'Can WhatsApp Automate Order Updates for an Indian MSME, and Where Are the Limits?', url: '/blog/2026-12-21-can-whatsapp-automate-order-updates-for-an-indian-msme-and-where-are-the-limits' }
  ]
};
