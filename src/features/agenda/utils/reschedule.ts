import type { Dayjs } from 'dayjs';
import dayjs, { normalizeRecurrenceRule } from '../../../lib/date';
import type { Appointment, AppointmentDropPayload } from '../../appointments/types';

const getDayAnchor = (isoDate: string): Dayjs => {
  const parsed = dayjs(isoDate);
  return parsed.isValid() ? parsed.startOf('day') : dayjs().startOf('day');
};

export const getDropDayDelta = (sourceStart: string, targetDate: Dayjs): number => {
  return targetDate.startOf('day').diff(getDayAnchor(sourceStart), 'day');
};

export const applyDayDeltaToAppointment = (
  appointment: Appointment,
  dayDelta: number,
): Appointment => {
  return {
    ...appointment,
    start: dayjs(appointment.start).add(dayDelta, 'day').toISOString(),
    end: dayjs(appointment.end).add(dayDelta, 'day').toISOString(),
    recurrence: normalizeRecurrenceRule(appointment.recurrence),
  };
};

export const buildRescheduledAppointment = (
  appointment: Appointment,
  payload: AppointmentDropPayload,
  targetDate: Dayjs,
): Appointment => {
  const sourceForDelta = dayjs(payload.start).isValid() ? payload.start : appointment.start;
  const dayDelta = getDropDayDelta(sourceForDelta, targetDate);

  return applyDayDeltaToAppointment(appointment, dayDelta);
};
