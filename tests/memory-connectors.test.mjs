import assert from 'node:assert/strict';
import test from 'node:test';
import { connector } from '../web/brain/ui/memory/report-connectors.js';

const root = { left: 20, right: 340, width: 320, bottom: 101.5 };
const left = { left: 10, right: 156, width: 146, top: 120, height: 101 };
const right = { left: 204, right: 350, width: 146, top: 120, height: 101 };
test('opposite arrow tips stay centered on the cards with fractional layout coordinates', () => {
  assert.equal(connector(root, left, false), 'M180 101.5 V170.5 H160');
  assert.equal(connector(root, right, false), 'M180 101.5 V170.5 H200');
});
test('the phone route clears stacked cards before turning toward a related report', () => {
  const linked = { left: 60, width: 240, top: 440 };
  assert.equal(connector(root, linked, true, 30), 'M30 101.5 V424 H180 V436');
  assert.equal(connector(root, linked, true, 10), 'M180 101.5 v8 H10 V424 H180 V436');
});
