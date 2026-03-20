// This file handles applications.validators.test.js logic.
import { describe, expect, it } from 'vitest';
import { normalizeApplicationPayload, parseListFilters } from './applications.validators.js';

describe('applications.validators', () => {
  it('parses valid list filters', () => {
    const filters = parseListFilters({
      status: 'Applied',
      search: '  frontend  ',
      date: '2026-03-20'
    });

    expect(filters).toEqual({
      status: 'Applied',
      search: 'frontend',
      date: '2026-03-20'
    });
  });

  it('throws when filter date is invalid', () => {
    expect(() =>
      parseListFilters({
        date: '2026-02-30'
      })
    ).toThrowError('Date must be in YYYY-MM-DD format.');
  });

  it('normalizes a valid create payload', () => {
    const payload = normalizeApplicationPayload(
      {
        company: '  Acme  ',
        role: '  Frontend Developer  ',
        jobLink: 'https://acme.test/job',
        salaryMin: '40000',
        salaryMax: '50000',
        status: 'Applied',
        dateApplied: '2026-03-20',
        followUpDate: '',
        notes: '  First interview scheduled.  '
      },
      { partial: false }
    );

    expect(payload).toEqual({
      company: 'Acme',
      role: 'Frontend Developer',
      jobLink: 'https://acme.test/job',
      salaryMin: 40000,
      salaryMax: 50000,
      status: 'Applied',
      dateApplied: '2026-03-20',
      followUpDate: null,
      notes: 'First interview scheduled.'
    });
  });

  it('throws when unknown fields are sent', () => {
    expect(() =>
      normalizeApplicationPayload(
        {
          company: 'Acme',
          role: 'Frontend Developer',
          dateApplied: '2026-03-20',
          isAdmin: true
        },
        { partial: false }
      )
    ).toThrowError('Unexpected fields: isAdmin');
  });
});
