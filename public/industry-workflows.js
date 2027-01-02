(() => {
  'use strict';
  const tabs = [...document.querySelectorAll('.industry-tabs [role="tab"]')];
  const panel = document.getElementById('industry-panel');
  const content = document.getElementById('industry-content');
  if (!tabs.length || !panel || !content) return;

  // Original line illustrations for the workflow stages.
  const icons = {
    document: '<path d="M10 4h15l9 9v23H10z"/><path d="M25 4v10h9M15 20h14M15 26h11"/>',
    inbox: '<path d="M8 16l5-9h14l5 9v17H8z"/><path d="M8 19h8l3 5h4l3-5h6"/>',
    scan: '<path d="M5 14V6h8M27 6h8v8M35 26v8h-8M13 34H5v-8M12 15h16M12 21h16M12 27h10"/>',
    shield: '<path d="M20 4l13 5v10c0 8-6 14-13 18C13 33 7 27 7 19V9z"/><path d="M13 20l5 5 9-11"/>',
    factory: '<path d="M5 34V18l10 5v-9l10 5V6h7l3 28zM11 28h4M20 28h4M29 28h3"/>',
    box: '<path d="M5 13l15-8 15 8v16l-15 8-15-8zM5 13l15 8 15-8M20 21v16M12 9l16 9"/>',
    chart: '<path d="M6 5v30h29M12 28v-8M20 28V14M28 28V9"/>',
    calendar: '<rect x="6" y="9" width="28" height="26" rx="3"/><path d="M12 5v8M28 5v8M6 17h28M13 23h5M22 23h5M13 29h5"/>',
    handoff: '<path d="M5 13h22M22 8l5 5-5 5M35 27H13M18 22l-5 5 5 5"/>',
    person: '<circle cx="20" cy="12" r="6"/><path d="M8 34v-3c0-7 5-11 12-11s12 4 12 11v3z"/>'
  };
  const examples = [
    {
      title: 'Client onboarding review',
      problem: 'Incomplete onboarding packs lead to repeated follow-ups. Organise the evidence and flag missing fields for an authorised reviewer.',
      steps: [
        ['inbox', 'Receive', 'Collect the application and supporting documents through an approved channel.'],
        ['scan', 'Check completeness', 'Extract required fields and flag missing or conflicting information. Keep source documents linked.'],
        ['shield', 'Review and release', 'An authorised reviewer checks exceptions and decides whether onboarding can proceed.']
      ],
      measure: 'Track missing-field rate, review time and repeat follow-ups. Keep eligibility decisions with the authorised team.'
    },
    {
      title: 'Client document reconciliation',
      problem: 'CA and advisory teams spend time matching records across statements and working papers. Surface differences for review.',
      steps: [
        ['document', 'Collect records', 'Import approved statements and ledger extracts with a clear period and client reference.'],
        ['scan', 'Match and flag', 'Match records using agreed rules and place unmatched entries in an exception queue.'],
        ['person', 'CA review', 'The engagement reviewer checks exceptions and signs off the working paper.']
      ],
      measure: 'Track unmatched items, review time and corrections after sign-off.'
    },
    {
      title: 'Supplier purchase review',
      problem: 'Purchase requests can arrive without current stock or vendor context. Bring those details together before approval.',
      steps: [
        ['factory', 'Read demand', 'Read approved stock levels, open orders and purchase requests from the ERP.'],
        ['box', 'Prepare proposal', 'Flag shortages and draft a purchase proposal using approved vendor and quantity rules.'],
        ['shield', 'Buyer approval', 'The buyer checks price, quantity and supplier terms before an order is sent.']
      ],
      measure: 'Track stockout exceptions, time to prepare a request and rejected proposals.'
    },
    {
      title: 'Order exception handling',
      problem: 'Retail teams juggle order, inventory and support systems when a shipment is delayed. Give agents one review queue.',
      steps: [
        ['box', 'Find exceptions', 'Identify delayed or mismatched orders using authorised order and fulfilment data.'],
        ['document', 'Draft update', 'Prepare a customer update from verified order status and the approved support policy.'],
        ['person', 'Agent review', 'An agent checks the message and handles refunds or unusual cases through the normal approval process.']
      ],
      measure: 'Track time to resolve exceptions, repeat contacts and corrected messages.'
    },
    {
      title: 'Appointment administration',
      problem: 'Scheduling teams spend time resolving incomplete booking requests. Limit automation to administrative information.',
      steps: [
        ['calendar', 'Receive request', 'Capture only the scheduling details needed through an approved channel.'],
        ['scan', 'Check availability', 'Check available slots and flag missing administrative information without interpreting medical data.'],
        ['person', 'Coordinator review', 'A coordinator confirms exceptions and sends the approved booking message. Clinical decisions remain with clinicians.']
      ],
      measure: 'Track booking turnaround, rescheduling and coordinator corrections.'
    }
  ];

  let current = 0;
  let selectedStep = 0;
  function render() {
    const item = examples[current];
    content.innerHTML = '<h3>' + item.title + '</h3><p>' + item.problem + '</p>' +
      '<div class="industry-flow" aria-label="Workflow steps">' +
      item.steps.map(([icon, title], i) =>
        '<button type="button" class="industry-step" aria-pressed="' + (i === selectedStep) + '" data-step="' + i + '">' +
        '<svg viewBox="0 0 40 40" aria-hidden="true">' + icons[icon] + '</svg>' +
        '<small>Step 0' + (i + 1) + '</small><strong>' + title + '</strong></button>'
      ).join('') + '</div>' +
      '<div class="industry-detail" aria-live="polite"><small>Step 0' + (selectedStep + 1) + ' · ' +
      item.steps[selectedStep][1] + '</small><p>' + item.steps[selectedStep][2] + '</p></div>' +
      '<p class="industry-measure"><strong>Measure:</strong> ' + item.measure + '</p>';
    content.querySelectorAll('[data-step]').forEach(button => {
      button.addEventListener('click', () => {
        selectedStep = Number(button.dataset.step);
        render();
        content.querySelector('[data-step="' + selectedStep + '"]').focus();
      });
    });
  }
  function selectTab(index, focus) {
    current = index;
    selectedStep = 0;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    render();
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(i, false));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (i + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      selectTab(next, true);
    });
  });
  render();
})();
