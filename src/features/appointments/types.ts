export type RecurrenceFrequency = 'none' | 'daily' | 'weekly' | 'monthly' | 'yearly';

export interface RecurrenceRule {
  frequency: RecurrenceFrequency;
  interval: number;
  until: string | null;
}

export interface Appointment {
  id: string;
  title: string;
  description: string;
  location: string;
  start: string;
  end: string;
  allDay: boolean;
  color: string;
  recurrence: RecurrenceRule;
  sourceId?: string;
}

export type AppointmentDraft = Omit<Appointment, 'id' | 'sourceId'>;

export interface AppointmentDropPayload {
  appointmentId: string;
  sourceId: string;
  start: string;
  end: string;
}
