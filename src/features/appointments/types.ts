export interface Appointment {
  id: string;
  title: string;
  description: string;
  location: string;
  start: string;
  end: string;
  allDay: boolean;
  color: string;
}

export type AppointmentDraft = Omit<Appointment, 'id'>;
