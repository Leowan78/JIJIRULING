import test from 'node:test';
import assert from 'node:assert/strict';
import { analyticsEnabled } from '../app/analytics-consent.mjs';

test('analytics only runs after an explicit acceptance', () => {
  for (const value of [null, '', 'rejected', 'unknown']) assert.equal(analyticsEnabled(value), false);
  assert.equal(analyticsEnabled('accepted'), true);
});
