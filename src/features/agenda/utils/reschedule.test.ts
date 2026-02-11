import dayjs from '../../../lib/date';
import { applyDayDeltaToAppointment, buildRescheduledAppointment } from './reschedule';
import type { Appointment, AppointmentDropPayload } from '../../appointments/types';

const sourceAppointment: Appointment = {
  id: 'source-1',
  title: 'Weekly sync',
  description: '',
  location: '',
  start: dayjs('2026-02-02T09:30:00.000Z').toISOString(),
  end: dayjs('2026-02-02T10:00:00.000Z').toISOString(),
  allDay: false,
  color: '#3f82ff',
  recurrence: { frequency: 'weekly', interval: 1, until: null },
};

describe('reschedule utils', () => {
  it('applies day delta to both start and end', () => {
    const moved = applyDayDeltaToAppointment(sourceAppointment, 2);
    expect(dayjs(moved.start).diff(dayjs(sourceAppointment.start), 'day')).toBe(2);
    expect(dayjs(moved.end).diff(dayjs(sourceAppointment.end), 'day')).toBe(2);
    expect(dayjs(moved.end).diff(dayjs(moved.start), 'minute')).toBe(30);
  });

  it('builds a rescheduled appointment from drop payload', () => {
    const payload: AppointmentDropPayload = {
      appointmentId: 'occ-1',
      sourceId: sourceAppointment.id,
      start: dayjs('2026-02-09T09:30:00.000Z').toISOString(),
      end: dayjs('2026-02-09T10:00:00.000Z').toISOString(),
    };

    const moved = buildRescheduledAppointment(
      sourceAppointment,
      payload,
      dayjs('2026-02-12T00:00:00.000Z'),
    );

    expect(dayjs(moved.start).diff(dayjs(sourceAppointment.start), 'day')).toBe(3);
    expect(dayjs(moved.end).diff(dayjs(sourceAppointment.end), 'day')).toBe(3);
    expect(dayjs(moved.end).diff(dayjs(moved.start), 'minute')).toBe(30);
  });
});
