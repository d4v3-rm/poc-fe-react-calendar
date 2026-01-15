import type { Dayjs } from 'dayjs';
import type { CalendarView } from '../../../lib/date';
import type { Appointment, AppointmentDropPayload } from '../../appointments/types';

export interface AgendaViewProps {
  focusedDate: Dayjs;
  appointments: Appointment[];
  onEdit: (appointment: Appointment) => void;
  onCreateAt: (start: Dayjs, end?: Dayjs, allDay?: boolean) => void;
  onFocusDate: (date: Dayjs, view?: CalendarView) => void;
  onDropAppointment: (payload: AppointmentDropPayload, targetDate: Dayjs) => void;
}
