import dayjs, { expandRecurringAppointmentsInRange, normalizeRecurrenceRule } from './date';
import type { Appointment } from '../features/appointments/types';

const baseAppointment: Appointment = {
  id: 'appointment-1',
  title: 'Weekly sync',
  description: '',
  location: '',
  start: dayjs('2026-02-02T09:00:00.000Z').toISOString(),
  end: dayjs('2026-02-02T10:00:00.000Z').toISOString(),
  allDay: false,
  color: '#3f82ff',
  recurrence: {
    frequency: 'weekly',
    interval: 1,
    until: dayjs('2026-02-28T23:59:59.999Z').toISOString(),
  },
};

describe('normalizeRecurrenceRule', () => {
  it('returns default values for invalid rules', () => {
    expect(normalizeRecurrenceRule({ frequency: 'invalid', interval: 0 })).toEqual({
      frequency: 'none',
      interval: 1,
      until: null,
    });
  });
});

describe('expandRecurringAppointmentsInRange', () => {
  it('expands recurring appointments in the selected range', () => {
    const start = dayjs('2026-02-01T00:00:00.000Z');
    const end = dayjs('2026-02-22T00:00:00.000Z');
    const expanded = expandRecurringAppointmentsInRange([baseAppointment], start, end);

    expect(expanded).toHaveLength(3);
    expect(expanded[0].sourceId).toBe(baseAppointment.id);
    expect(dayjs(expanded[0].start).format('YYYY-MM-DD')).toBe('2026-02-02');
    expect(dayjs(expanded[1].start).format('YYYY-MM-DD')).toBe('2026-02-09');
    expect(dayjs(expanded[2].start).format('YYYY-MM-DD')).toBe('2026-02-16');
  });

  it('keeps non-recurring appointments as-is when they overlap the range', () => {
    const nonRecurring: Appointment = {
      ...baseAppointment,
      id: 'single-1',
      recurrence: { frequency: 'none', interval: 1, until: null },
    };

    const expanded = expandRecurringAppointmentsInRange(
      [nonRecurring],
      dayjs('2026-02-01T00:00:00.000Z'),
      dayjs('2026-02-03T00:00:00.000Z'),
    );

    expect(expanded).toHaveLength(1);
    expect(expanded[0].id).toBe(nonRecurring.id);
    expect(expanded[0].sourceId).toBe(nonRecurring.id);
  });
});
