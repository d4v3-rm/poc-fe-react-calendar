import type { DragEvent } from 'react';
import type { Appointment, AppointmentDropPayload } from '../../appointments/types';

export const APPOINTMENT_DRAG_DATA_TYPE = 'application/x-poc-agenda-appointment';

export const createAppointmentDropPayload = (appointment: Appointment): AppointmentDropPayload => {
  return {
    appointmentId: appointment.id,
    sourceId: appointment.sourceId ?? appointment.id,
    start: appointment.start,
    end: appointment.end,
  };
};

export const setAppointmentDragData = (
  event: DragEvent<HTMLElement>,
  appointment: Appointment,
): void => {
  const payload = createAppointmentDropPayload(appointment);
  event.dataTransfer.setData(APPOINTMENT_DRAG_DATA_TYPE, JSON.stringify(payload));
  event.dataTransfer.effectAllowed = 'move';
};

export const getAppointmentDropPayload = (
  event: DragEvent<HTMLElement>,
): AppointmentDropPayload | null => {
  const rawPayload = event.dataTransfer.getData(APPOINTMENT_DRAG_DATA_TYPE);
  if (!rawPayload) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawPayload) as Partial<AppointmentDropPayload>;
    if (
      typeof parsed.appointmentId !== 'string' ||
      typeof parsed.sourceId !== 'string' ||
      typeof parsed.start !== 'string' ||
      typeof parsed.end !== 'string'
    ) {
      return null;
    }

    return {
      appointmentId: parsed.appointmentId,
      sourceId: parsed.sourceId,
      start: parsed.start,
      end: parsed.end,
    };
  } catch {
    return null;
  }
};
