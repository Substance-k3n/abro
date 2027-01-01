import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';

import { todayISO } from './dates.ts';

const originalZone = process.env.TZ;

function todayIn(zone: string, instant: string): string {
  process.env.TZ = zone;
  return todayISO(new Date(instant));
}

describe('todayISO', () => {
  after(() => {
    if (originalZone === undefined) {
      delete process.env.TZ;
    } else {
      process.env.TZ = originalZone;
    }
  });

  it('is already the new day just after midnight in Addis Ababa', () => {
    // 22:30 UTC on 1 Jan is 01:30 on 2 Jan in Addis (UTC+3).
    assert.equal(todayIn('Africa/Addis_Ababa', '2027-01-01T22:30:00Z'), '2027-01-02');
  });

  it('changes day at midnight in Addis Ababa, not at 3am', () => {
    assert.equal(todayIn('Africa/Addis_Ababa', '2027-01-01T20:59:59Z'), '2027-01-01');
    assert.equal(todayIn('Africa/Addis_Ababa', '2027-01-01T21:00:00Z'), '2027-01-02');
  });

  it('rolls over the month and year', () => {
    assert.equal(todayIn('Africa/Addis_Ababa', '2026-12-31T21:00:00Z'), '2027-01-01');
  });

  it('is still the old day in the evening west of UTC', () => {
    assert.equal(todayIn('America/New_York', '2027-01-02T02:00:00Z'), '2027-01-01');
  });
});
