import type { RootState } from '../../app/store';

export const selectAppointments = (state: RootState) => state.appointments.items;
export const selectCalendarState = (state: RootState) => state.calendar;
