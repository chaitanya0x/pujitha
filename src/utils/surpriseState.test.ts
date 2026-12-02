import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampChapterIndex,
  DEFAULT_SURPRISE_STATE,
  drawNextNoteIndex,
  getHugMilestoneMessage,
  markNoteAsRead,
  parsePersistedState,
  redeemCoupon,
  shouldAutostartFromSearch,
} from './surpriseState';

test('parsePersistedState returns defaults for empty or malformed JSON', () => {
  assert.deepEqual(parsePersistedState(null), DEFAULT_SURPRISE_STATE);
  assert.deepEqual(parsePersistedState('{not-valid-json'), DEFAULT_SURPRISE_STATE);
});

test('parsePersistedState sanitizes valid partial payload', () => {
  const parsed = parsePersistedState(
    JSON.stringify({
      letterOpened: true,
      candlesBlown: false,
      hugsSent: 4.8,
      readNoteIds: ['note-1', 123, 'note-2'],
      redeemedCouponIds: ['coupon-kisses'],
    }),
  );

  assert.equal(parsed.letterOpened, true);
  assert.equal(parsed.candlesBlown, false);
  assert.equal(parsed.hugsSent, 4);
  assert.deepEqual(parsed.readNoteIds, ['note-1', 'note-2']);
  assert.deepEqual(parsed.redeemedCouponIds, ['coupon-kisses']);
});

test('shouldAutostartFromSearch detects autostart=1 query param', () => {
  assert.equal(shouldAutostartFromSearch('?autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?foo=bar&autostart=1'), true);
  assert.equal(shouldAutostartFromSearch('?autostart=0'), false);
  assert.equal(shouldAutostartFromSearch(''), false);
});

test('clampChapterIndex stays safely within chapter bounds', () => {
  assert.equal(clampChapterIndex(-2, 4), 0);
  assert.equal(clampChapterIndex(2, 4), 2);
  assert.equal(clampChapterIndex(9, 4), 3);
  assert.equal(clampChapterIndex(1, 0), 0);
});

test('drawNextNoteIndex prioritizes unread notes before cycling', () => {
  const notes = ['a', 'b', 'c'];
  assert.equal(drawNextNoteIndex(null, [], notes), 0);
  assert.equal(drawNextNoteIndex(0, ['a'], notes), 1);
  assert.equal(drawNextNoteIndex(1, ['a', 'b'], notes), 2);
  // Once all are read, cycles forward
  assert.equal(drawNextNoteIndex(2, ['a', 'b', 'c'], notes), 0);
  assert.equal(drawNextNoteIndex(0, ['a', 'b', 'c'], notes), 1);
});

test('markNoteAsRead and redeemCoupon are idempotent', () => {
  const read1 = markNoteAsRead([], 'n1');
  const read2 = markNoteAsRead(read1, 'n1');
  assert.deepEqual(read2, ['n1']);

  const redeemed1 = redeemCoupon([], 'c1');
  const redeemed2 = redeemCoupon(redeemed1, 'c1');
  assert.deepEqual(redeemed2, ['c1']);
});

test('getHugMilestoneMessage scales with hug counts', () => {
  assert.match(getHugMilestoneMessage(0), /Tap to send/);
  assert.match(getHugMilestoneMessage(1), /1 warm bear hug/);
  assert.match(getHugMilestoneMessage(3), /3 squishy bear hugs/);
  assert.match(getHugMilestoneMessage(7), /7 hugs sent/);
  assert.match(getHugMilestoneMessage(12), /endless love unlocked/);
});
