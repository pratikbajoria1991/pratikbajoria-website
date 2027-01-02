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
let nodes = {};
function group(name) {
  return Array.from({ length: 3 }, (_, i) => {
    const node = new Element(name + '-' + i);
    node.dataset = { [name]: String(i) };
    return node;
  });
}
content.querySelectorAll = (selector) => {
  const name = selector.slice(6, -1);
  nodes[name] = group(name);
  return nodes[name];
};
content.querySelector = (selector) => {
  const match = selector.match(/data-(step|record)="(\d+)"/);
  if (match) return nodes[match[1]][Number(match[2])];
  const name = selector.slice(6, -1);
  return nodes[name] || (nodes[name] = new Element(name));
};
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
  assert.equal(nodes.step.length, 3);
  assert.equal(nodes.record.length, 3);
  nodes.record[1].handlers.click();
  assert.ok(content.innerHTML.includes('Needs review'));
  assert.equal(nodes.record[1].focused, true);
  nodes.approve.handlers.click();
  assert.ok(content.innerHTML.includes('Reviewed in demo'));
  nodes.reset.handlers.click();
  assert.ok(!content.innerHTML.includes('Reviewed in demo</strong>'));
  nodes.step[2].handlers.click();
  assert.ok(content.innerHTML.includes('aria-pressed="true"'));
  assert.equal(nodes.step[2].focused, true);
});
let prevented = false;
tabs[4].handlers.keydown({ key: 'ArrowRight', preventDefault() { prevented = true; } });
assert.ok(prevented && tabs[0].focused);
assert.ok(content.innerHTML.includes(titles[0]));
console.log('Industry walkthroughs: five tabs, step controls and keyboard navigation passed.');
