module.exports = {
  title: 'How Do You Automate Purchase Order to Payment in a Manufacturing MSME?',
  seoTitle: 'Automate Purchase Order to Payment in a Manufacturing MSME',
  metaDescription: 'A step-by-step way for Indian manufacturing MSMEs to automate the purchase order, goods receipt, invoice match and payment cycle, with the 45-day rule for micro and small suppliers built in.',
  category: 'MSME operations',
  image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&q=85',
  keywords: ['purchase order to payment automation', 'three-way match MSME', 'MSME 45-day payment rule', 'manufacturing MSME accounts payable', 'GRN invoice matching India'],
  excerpt: 'A plain guide for manufacturing owners: which steps from purchase order to payment can be automated, where a person must still approve, and how to keep payments to micro and small suppliers inside the 45-day limit.',
  sources: [
    { title: 'Micro, Small and Medium Enterprises Development Act, 2006 (MSME Samadhaan)', url: 'https://samadhaan.msme.gov.in/WriteReadData/DocumentFile/MSMED2006act.pdf' },
    { title: 'PIB, Ministry of MSME: Schemes to clear delayed payment in MSMEs (24 July 2023)', url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1942085' },
    { title: 'Income Tax Department: Income-tax Act, 2025 comes into force from 1 April 2026', url: 'https://www.incometaxindia.gov.in/documents/d/guest/press-release-income-tax-act-2025-comes-into-force-from-01-april-2026-pdf' }
  ],
  intro: [
    'Automate the purchase order (PO) to payment cycle in five linked steps: raise POs from approved requisitions, record goods receipts against the PO, match each supplier invoice to the PO and receipt, route only the mismatches to a person, and schedule payments by due date. Keep human approval for new suppliers, price changes, quantity mismatches and every payment release. Build the 45-day limit for micro and small suppliers into the due-date logic from day one, because a late payment there costs interest and, under income-tax law, can delay the deduction.',
    'In many manufacturing MSMEs, purchase is the busiest finance process and the least connected. The PO sits in Tally or an Excel sheet, the gate entry is on paper, the stores team keeps its own register, invoices arrive by email and WhatsApp, and the accounts team reconciles all of it at month end. Payments then go out based on who calls loudest. Automation helps less by being clever and more by making sure each document is linked to the one before it.'
  ],
  sections: [
    {
      heading: 'Step 1: Start every purchase from an approved requisition',
      paragraphs: ['The cleanest PO cycle begins before the PO. A requisition from production or stores, approved by a named person within a set limit, becomes the PO. That gives you one record that says who asked, who approved and why.'],
      bullets: [
        'Keep an approved supplier list with GSTIN, bank details, payment terms and whether the supplier is a micro or small enterprise on Udyam.',
        'Set approval limits by value, for example the plant head up to one level and the owner above it.',
        'Let the system create the PO from the requisition, using the agreed rate from the supplier master, so nobody retypes it.'
      ]
    },
    {
      heading: 'Step 2: Record the goods receipt against the PO',
      paragraphs: [
        'The goods receipt note (GRN) is where most MSMEs lose control. If stores does not record what actually arrived, in what quantity and condition, the invoice has nothing to be checked against.',
        'Record the GRN in the same system as the PO, at the gate or in stores, by scanning or selecting the PO number. Capture short supply, rejections and the date of acceptance. That acceptance date matters later, because the payment period for micro and small suppliers runs from it.'
      ]
    },
    {
      heading: 'Step 3: Match the invoice to the PO and the receipt',
      paragraphs: ['This is the step AI and automation do well. When a supplier invoice arrives, a tool can read it, pull out the supplier, invoice number, items, quantities, rates and tax, and compare them with the PO and the GRN. This is called a three-way match.'],
      bullets: [
        'If quantity, rate and tax agree within a small tolerance you set, the invoice is marked ready for payment.',
        'If anything differs, such as a higher rate, more units billed than received, or a missing GRN, the invoice goes to an exception queue with the reason shown.',
        'Duplicate invoice numbers from the same supplier are blocked automatically.'
      ],
      after: ['If you already collect vendor invoices automatically, as covered in [How Can an MSME Collect GST Invoices From Vendors Automatically Without Losing Control?](/blog/2026-12-18-how-can-an-msme-collect-gst-invoices-from-vendors-automatically-without-losing-control), this step plugs straight into that inbox.']
    },
    {
      heading: 'Step 4: Send only the exceptions to a person',
      bulletsLast: true,
      paragraphs: [
        'The aim is not to remove people. It is to make sure they spend their time on the 10 or 20 invoices that need judgement, not on the hundreds that match. Each exception should show the PO, the GRN and the invoice side by side, with the difference highlighted, and a clear owner: purchase for rate differences, stores for quantity, accounts for tax.',
        'Keep a person in the loop for:'
      ],
      bullets: [
        'Any new supplier, or any change to a supplier’s bank account. Confirm bank changes by phone on a number you already hold, never from the email that asked for the change.',
        'Rate increases over the PO price.',
        'Partial or rejected deliveries.',
        'Every payment run, approved by someone other than the person who prepared it.'
      ]
    },
    {
      heading: 'Step 5: Schedule payments by due date, with the 45-day rule built in',
      bulletsLast: true,
      paragraphs: [
        'Once an invoice is matched, the system should calculate its due date and put it into a weekly payment proposal. For most suppliers, that is your agreed credit period. For micro and small enterprises, the law sets an outer limit.',
        'Under the MSMED Act, 2006, a buyer has to pay a micro or small supplier by the date agreed in writing, which cannot be more than 45 days from the day the goods or services are accepted (or deemed accepted). Where there is no written agreement, the period is shorter. Late payment carries compound interest at three times the bank rate notified by the Reserve Bank ([MSMED Act, 2006][1]). The Government also notes that companies whose payments to these suppliers go beyond 45 days must file a half-yearly return with the Ministry of Corporate Affairs, and that the income-tax deduction for such purchases is allowed only when payment is actually made ([PIB, Ministry of MSME][2]). That income-tax rule, earlier section 43B(h), continues under the Income-tax Act, 2025, which has applied from 1 April 2026 ([Income Tax Department][3]).',
        'In practice, this means three things for your setup:'
      ],
      bullets: [
        'Mark micro and small suppliers in the supplier master and keep their Udyam details on file.',
        'Calculate their due date from the GRN acceptance date, not the invoice date.',
        'Flag any such invoice still unpaid after 30 days, so there is time to clear it before day 45.'
      ],
      after: ['This is general information, not tax or legal advice. Confirm how these rules apply to your business with your own tax adviser.']
    },
    {
      heading: 'What tools do you need?',
      paragraphs: [
        'You do not need a large ERP to start. Many MSMEs run this cycle with their existing accounting software for POs and GRNs, a document-reading tool for invoices, and a simple workflow tool for approvals and the payment proposal. The test is whether every invoice can be traced back to a GRN and a PO, and whether every payment shows who approved it.',
        'Before you buy anything, map how the cycle runs today: who raises the PO, where the GRN is recorded, how invoices arrive and who releases payments. The gaps in that map tell you what to automate first. The [free AI Opportunity Scorecard](/scorecard) can help you rank this workflow against others, and the [AI Opportunity Audit](/audit) is the outside view if you want one.'
      ]
    },
    {
      heading: 'How do you know it is working?',
      paragraphs: ['Measure a few numbers before go-live and again after 90 days: the share of invoices that match without a person touching them, the average days from GRN to payment, the number of micro and small supplier invoices paid after 45 days, and the count of duplicate or wrong payments caught. The method is in [How Do You Measure ROI on an AI Workflow in the First 90 Days?](/blog/2026-12-20-how-do-you-measure-roi-on-an-ai-workflow-in-the-first-90-days)']
    }
  ],
  faq: [
    { q: 'What is purchase order to payment automation?', a: 'It links each step of buying, from requisition and purchase order to goods receipt, invoice matching and payment, so that documents are checked against each other automatically and only mismatches go to a person.' },
    { q: 'What is a three-way match?', a: 'It compares the supplier invoice with the purchase order and the goods receipt note. If quantity, rate and tax agree, the invoice can be approved for payment. If they differ, someone reviews it.' },
    { q: 'Can AI approve supplier payments on its own?', a: 'It should not. AI can read invoices, match them and prepare a payment proposal, but a named person should approve every payment run and every change to supplier bank details.' },
    { q: 'How long can a manufacturer take to pay a micro or small supplier?', a: 'Under the MSMED Act, 2006, no more than 45 days from acceptance of the goods or services where there is a written agreement, and less where there is none. Confirm the details with your tax adviser.' },
    { q: 'Do I need an ERP to automate the PO cycle?', a: 'Not always. Many MSMEs start with their accounting software, an invoice-reading tool and a simple approval workflow. What matters is that each payment can be traced to a PO and a goods receipt.' }
  ],
  related: [
    { title: 'How Can an MSME Collect GST Invoices From Vendors Automatically Without Losing Control?', url: '/blog/2026-12-18-how-can-an-msme-collect-gst-invoices-from-vendors-automatically-without-losing-control' },
    { title: 'How Do You Measure ROI on an AI Workflow in the First 90 Days?', url: '/blog/2026-12-20-how-do-you-measure-roi-on-an-ai-workflow-in-the-first-90-days' },
    { title: 'MSME invoice follow-up: a practical workflow for cleaner collections', url: '/blog/2026-12-12-msme-invoice-follow-up-a-practical-workflow-for-cleaner-collections' }
  ]
};
