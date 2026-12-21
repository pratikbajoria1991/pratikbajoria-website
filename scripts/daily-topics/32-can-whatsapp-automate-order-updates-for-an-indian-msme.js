module.exports = {
  title: 'Can WhatsApp Automate Order Updates for an Indian MSME, and Where Are the Limits?',
  seoTitle: 'WhatsApp Order Updates for Indian MSMEs: What to Automate and the Limits',
  metaDescription: 'Can an Indian MSME automate order updates on WhatsApp? What works, Meta’s template and 24-hour rules, opt-in, data limits, and where a person must step in.',
  category: 'MSME operations',
  image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=85',
  keywords: ['WhatsApp order updates MSME', 'WhatsApp Business API order notifications India', 'WhatsApp utility template order update', 'WhatsApp 24-hour window', 'WhatsApp opt-in DPDP'],
  excerpt: 'Yes, most order updates can run on WhatsApp automatically. This guide covers which updates fit, the platform rules that set the limits, and where a person must step in.',
  sources: [
    { title: 'Meta for Developers: Template categorization (updated 3 December 2026)', url: 'https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/template-categorization' },
    { title: 'WhatsApp Business Messaging Policy (last updated 23 September 2026)', url: 'https://whatsappbusiness.com/policy/' },
    { title: 'PIB Backgrounder: Digital Personal Data Protection Rules, 2025', url: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2190655' }
  ],
  intro: [
    'Yes. An Indian MSME can automate most order updates on WhatsApp: order confirmed, dispatched, out for delivery, delivered, delayed, and refund processed. The limits come from three places. Meta’s rules decide what you can send and when. Your own data decides whether the update is right. And some moments, such as a damaged delivery or a payment dispute, need a person, not a template.',
    'This guide is about outbound order updates. For how automated replies should feel to the customer, see [WhatsApp automation that still feels like customer care](/blog/2026-09-28-whatsapp-automation-that-still-feels-like-customer-care).'
  ],
  sections: [
    {
      heading: 'Which order updates work well on WhatsApp',
      paragraphs: [
        'The updates that work are the ones triggered by a real event in your system, carrying details specific to that customer’s order. Meta’s template guidelines list order management as a utility use: messages that confirm, update or cancel an order “using specific order or transaction details in the body of your message” ([Meta template categorization][1]).'
      ],
      bullets: [
        'Order confirmation: order number, items, amount and expected dispatch date.',
        'Dispatch and tracking: courier name, tracking number and expected delivery date.',
        'Delay or backorder: which item is late, the new date if you know it, and how to cancel.',
        'Delivery confirmation: with a way to report a problem with that specific order.',
        'Return and refund status: item received, refund amount and when it was processed.',
        'B2B dispatch notes: for distributors and manufacturers, a dispatch alert to the dealer with invoice number and vehicle or LR details.'
      ]
    },
    {
      heading: 'Limit 1: utility updates must stay non-promotional',
      paragraphs: [
        'Meta sorts business-initiated templates into marketing, utility and authentication. A utility template must be non-promotional and specific to the user’s order, account or transaction. Meta says order messages “should not promote, recommend, upsell, or cross-sell products; include offers; or attempt to secure renewals”, and a template that mixes an order update with a promotion is treated as marketing ([Meta template categorization][1]).',
        'In practice: keep the discount code out of the dispatch message. If you want to send offers, write a separate marketing template and send it only to customers who agreed to receive promotions. Meta prices categories differently, so check its current pricing page rather than relying on an old rate card.'
      ]
    },
    {
      heading: 'Limit 2: templates outside the 24-hour window',
      paragraphs: [
        'On the WhatsApp Business Platform, you can reply freely within the 24-hour customer service window, which opens and resets each time the customer messages you. Outside that window, and for any conversation you start, you may only send approved message templates ([WhatsApp Business Messaging Policy][2]).',
        'Most order updates are sent hours or days after the customer last wrote to you, so they need approved templates. Plan the full set before you build: one template per order event, with variables for order number, date, courier and amount. Meta reviews templates and can pause or reject them, so keep the wording plain and factual.'
      ]
    },
    {
      heading: 'Limit 3: opt-in and opt-out',
      paragraphs: [
        'The policy says you may message people only if they gave you their number and you received opt-in permission to send them messages. You must also respect any request to stop, on or off WhatsApp ([WhatsApp Business Messaging Policy][2]).',
        'Add a clear WhatsApp consent line at checkout, on the order form, or in the dealer onboarding form, and record when and how each customer agreed. Make “stop” work in practice: when someone opts out, the system should stop sending, not just tag the contact.'
      ]
    },
    {
      heading: 'Limit 4: the data behind the message',
      paragraphs: [
        'WhatsApp only sends what your systems tell it. If the order status in your sheet, ERP or e-commerce panel is wrong or late, the customer gets a wrong update faster. Before you automate, check three things:'
      ],
      bullets: [
        'One source of truth: each order status comes from one system, not from staff updating three places.',
        'Courier data you trust: tracking updates come from the courier’s feed, not from manual entry.',
        'Clean phone numbers: one verified number per customer, with country code, linked to the order.'
      ],
      after: [
        'The policy also says not to share or ask for full card numbers, bank account numbers or ID numbers over WhatsApp ([WhatsApp Business Messaging Policy][2]). Keep those out of templates and out of free-text replies.'
      ]
    },
    {
      heading: 'Limit 5: personal data rules in India',
      paragraphs: [
        'An order update carries a name, a phone number, an address and what someone bought. That is personal data. The Digital Personal Data Protection Rules, 2025 were notified on 14 November 2025 with a phased compliance period, and they expect businesses to keep reasonable security safeguards and tell affected people about breaches ([PIB DPDP Rules backgrounder][3]). Know which provider holds your WhatsApp data, who on your team can see chat history, and how long it is kept. This is general information, not legal advice. Confirm your obligations with your own counsel.'
      ]
    },
    {
      heading: 'Where a person must step in',
      paragraphs: [
        'Automation handles the routine. People handle the exceptions. Route these to a named person, with the order details already attached:'
      ],
      bullets: [
        'Damaged, wrong or missing items: the customer needs a decision, not a template.',
        'Payment disputes and refunds outside policy: anything that changes money owed.',
        'Repeated delays: a second delay on the same order should reach a person before the customer writes in.',
        'Angry or confused replies: the policy requires a clear escalation path, such as a human agent, phone number or email, when you automate replies ([WhatsApp Business Messaging Policy][2]).'
      ]
    },
    {
      heading: 'WhatsApp Business app or the Business Platform?',
      paragraphs: [
        'The free WhatsApp Business app suits a small business sending a modest number of updates by hand, with quick replies and saved labels. It does not connect to your order system on its own. Once updates should trigger automatically from your e-commerce store, ERP or courier feed, you need the WhatsApp Business Platform, usually through a Meta business solution provider or Meta’s own cloud API. Ask any provider for the template approval process, opt-out handling, data storage location and an exit plan before you sign. Our checklist on [what an AI automation proposal should include](/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it) applies here too.'
      ]
    },
    {
      heading: 'A simple rollout plan',
      bullets: [
        'List every order event and pick the three customers ask about most, usually dispatch, delay and delivery.',
        'Fix the data source for those three events.',
        'Write one plain utility template per event and get them approved.',
        'Add WhatsApp consent to checkout or onboarding, and test opt-out.',
        'Define who handles exceptions and how fast.',
        'Run for a month, then compare “where is my order” calls and messages against the month before.'
      ],
      after: [
        'To see whether order updates are the right first workflow for your business, try the [free AI Opportunity Scorecard](/scorecard). If you want an outside view across several workflows, the [AI Opportunity Audit](/audit) is the place to start. Related reading: [MSME invoice follow-up workflow](/blog/2026-12-12-msme-invoice-follow-up-a-practical-workflow-for-cleaner-collections).'
      ]
    }
  ],
  faq: [
    { q: 'Can an Indian MSME automate order updates on WhatsApp?', a: 'Yes. Order confirmations, dispatch, delay, delivery and refund updates can be sent automatically from your order system through the WhatsApp Business Platform, using approved utility templates and only to customers who opted in.' },
    { q: 'Can I add a discount code to an order update?', a: 'Not if you want it treated as a utility message. Meta treats a template that mixes an order update with a promotion as marketing. Send offers separately, and only to customers who agreed to receive them.' },
    { q: 'Do I need customer consent to send order updates on WhatsApp?', a: 'Yes. WhatsApp’s policy requires opt-in permission before you message someone, and you must stop when they ask. Record how and when each customer agreed.' },
    { q: 'What is the 24-hour window on WhatsApp?', a: 'It is the period after a customer messages you, during which you can reply freely. It resets with each customer message. Outside it, and for any message you start, you must use an approved template.' },
    { q: 'Is the free WhatsApp Business app enough for order updates?', a: 'For a few updates a day sent by hand, often yes. For updates triggered automatically by your store, ERP or courier data, you need the WhatsApp Business Platform.' },
    { q: 'Which order problems should still go to a person?', a: 'Damaged or wrong items, payment disputes, repeated delays and confused or angry replies. Send these to a named person with the order details attached.' }
  ],
  related: [
    { title: 'WhatsApp automation that still feels like customer care', url: '/blog/2026-09-28-whatsapp-automation-that-still-feels-like-customer-care' },
    { title: 'MSME invoice follow-up: a practical workflow for cleaner collections', url: '/blog/2026-12-12-msme-invoice-follow-up-a-practical-workflow-for-cleaner-collections' },
    { title: 'What should an AI automation proposal include before you sign it?', url: '/blog/2026-12-17-what-should-an-ai-automation-proposal-include-before-you-sign-it' }
  ]
};
