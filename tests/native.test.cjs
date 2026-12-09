const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const handlers = {}, calls = [];
let source, launchError = false;
const notice = { setAttribute() {}, hidden: true, textContent: '' };
const context = {
  window: {}, Date, setTimeout: () => 0, clearTimeout() {},
  document: { addEventListener: (key, fn) => handlers[key] = fn, getElementById: () => notice, hidden: false },
  localStorage: { setItem: (key, value) => calls.push(JSON.parse(value)) },
  tizen: {
    application: {
      launch(id, ok, fail) { calls.push(id); launchError ? fail({message: 'Unavailable'}) : ok(); },
      getCurrentApplication: () => ({ hide: () => calls.push('hide') })
    },
    systeminfo: { getPropertyValue: (key, ok) => ok({ connected: [{type:'TV', number:0}], disconnected: [{type:'HDMI', number:1}, {type:'HDMI', number:2}] }) },
    tvwindow: { setSource: (s, ok) => { source = s; ok(); } }
  }
};
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/assets/apps.js'), 'utf8'), context);
vm.runInNewContext(fs.readFileSync(path.join(root, 'app/assets/native.js'), 'utf8'), context);
function click(action, name, port) {
  handlers.click({ target: {closest: () => ({dataset: {action, name, source: port}})}, preventDefault() {}, stopImmediatePropagation() {} });
}
for (const [name, id] of Object.entries(context.window.FORK_TV_APPS)) {
  const before = calls.length;
  click('app', name);
  assert.equal(calls[before], id);
  assert.equal(calls[before + 1].result, 'launched');
  if (name === 'AirPlay') assert.equal(calls.at(-1), 'hide', 'Release fullscreen so the pairing code can appear');
}
click('source', 'HDMI 2', 'HDMI 2');
assert.equal(source.type, 'HDMI'); assert.equal(source.number, 2); assert.equal(calls.at(-1), 'hide');
click('source', 'Télévision', 'Antenne'); assert.equal(source.type, 'TV');
click('source', 'HDMI 9', 'HDMI 9'); assert.match(notice.textContent, /pas disponible/);
launchError = true; click('app', 'Netflix'); assert.match(calls.at(-1).result, /^error:/);
click('app', 'Not installed'); assert.match(notice.textContent, /pas installée/);
console.log('PASS: app routing, AirPlay fullscreen release, source selection, missing source and launch errors.');
