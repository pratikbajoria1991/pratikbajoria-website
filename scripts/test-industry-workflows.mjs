import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

class Element {
  constructor(id) { this.id = id; this.attrs = {}; this.handlers = {}; this.innerHTML = ''; }
  setAttribute(key, value) { this.attrs[key] = value; }
  addEventListener(key, fn) { this.handlers[key] = fn; }
  focus() { this.focused = true; }
}
const tabs = Array.from({ length: 5 }, (_, i) => new Element('industry-tab-' + i));
const panel = new Element('industry-panel');
const content = new Element('industry-content');
let steps = [];
content.querySelectorAll = () => {
  steps = Array.from({ length: 3 }, (_, i) => new Element('step-' + i));
  steps.forEach((step, i) => { step.dataset = { step: String(i) }; });
  return steps;
};
content.querySelector = (selector) => steps[Number(selector.match(/"(\d+)"/)[1])];
const document = {
  querySelectorAll: () => tabs,
  getElementById: (id) => ({ 'industry-panel': panel, 'industry-content': content })[id]
};
runInNewContext(readFileSync(new URL('../public/industry-workflows.js', import.meta.url), 'utf8'), { document });
const titles = ['Client onboarding review', 'Client document reconciliation', 'Supplier purchase review', 'Order exception handling', 'Appointment administration'];
tabs.forEach((tab, i) => {
  tab.handlers.click();
  assert.ok(content.innerHTML.includes(titles[i]));
  assert.equal(panel.attrs['aria-labelledby'], tab.id);
  assert.equal(tabs.filter(t => t.attrs['aria-selected'] === 'true').length, 1);
  assert.equal(steps.length, 3);
  steps[2].handlers.click();
  assert.ok(content.innerHTML.includes('aria-pressed="true"'));
  assert.equal(steps[2].focused, true);
});
let prevented = false;
tabs[4].handlers.keydown({ key: 'ArrowRight', preventDefault() { prevented = true; } });
assert.ok(prevented && tabs[0].focused);
assert.ok(content.innerHTML.includes(titles[0]));
console.log('Industry walkthroughs: five tabs, step controls and keyboard navigation passed.');
