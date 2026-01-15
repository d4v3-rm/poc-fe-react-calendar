import type { Appointment } from '../../appointments/types';

export type AppointmentColorFilter = 'all' | string;

export interface AgendaFilters {
  search: string;
  color: AppointmentColorFilter;
}

export const defaultAgendaFilters: AgendaFilters = {
  search: '',
  color: 'all',
};

const normalizeSearch = (value: string): string => value.trim().toLowerCase();

export const appointmentMatchesSearch = (appointment: Appointment, search: string): boolean => {
  const normalized = normalizeSearch(search);

  if (!normalized) {
    return true;
  }

  const haystack = `${appointment.title} ${appointment.description} ${appointment.location}`.toLowerCase();
  return haystack.includes(normalized);
};

export const appointmentMatchesColor = (
  appointment: Appointment,
  color: AppointmentColorFilter,
): boolean => {
  if (!color || color === 'all') {
    return true;
  }

  return appointment.color === color;
};

export const filterAppointments = (
  appointments: Appointment[],
  filters: AgendaFilters,
): Appointment[] => {
  return appointments.filter(
    (appointment) =>
      appointmentMatchesSearch(appointment, filters.search) &&
      appointmentMatchesColor(appointment, filters.color),
  );
};
