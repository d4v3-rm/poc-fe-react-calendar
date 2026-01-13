import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import dayjs, { normalizeLocale } from '../../lib/date';
import i18n from '../../i18n/config';
import { appointmentColorPalette } from '../../theme/colors';
import type { Appointment, AppointmentDraft } from './types';

export const APPOINTMENTS_STORAGE_KEY = 'poc_fe_react_calendar_appointments_v1';

interface AppointmentsState {
  items: Appointment[];
}

const buildSeedAppointments = (): Appointment[] => {
  const now = dayjs();
  const t = i18n.getFixedT(normalizeLocale(i18n.resolvedLanguage ?? i18n.language));

  return [
    {
      id: nanoid(),
      title: t('seeds.dailyStandup.title'),
      description: t('seeds.dailyStandup.description'),
      location: t('seeds.dailyStandup.location'),
      start: now.hour(9).minute(30).second(0).millisecond(0).toISOString(),
      end: now.hour(10).minute(0).second(0).millisecond(0).toISOString(),
      allDay: false,
      color: appointmentColorPalette.blueTeams,
    },
    {
      id: nanoid(),
      title: t('seeds.sprintReview.title'),
      description: t('seeds.sprintReview.description'),
      location: t('seeds.sprintReview.location'),
      start: now.add(1, 'day').hour(14).minute(0).second(0).millisecond(0).toISOString(),
      end: now.add(1, 'day').hour(15).minute(30).second(0).millisecond(0).toISOString(),
      allDay: false,
      color: appointmentColorPalette.green,
    },
    {
      id: nanoid(),
      title: t('seeds.roadmapWorkshop.title'),
      description: t('seeds.roadmapWorkshop.description'),
      location: t('seeds.roadmapWorkshop.location'),
      start: now.add(3, 'day').startOf('day').toISOString(),
      end: now.add(3, 'day').endOf('day').toISOString(),
      allDay: true,
      color: appointmentColorPalette.amber,
    },
  ];
};

const sortAppointments = (items: Appointment[]): Appointment[] => {
  return [...items].sort((a, b) => dayjs(a.start).valueOf() - dayjs(b.start).valueOf());
};

const loadInitialAppointments = (): Appointment[] => {
  if (typeof window === 'undefined') {
    return sortAppointments(buildSeedAppointments());
  }

  const persisted = window.localStorage.getItem(APPOINTMENTS_STORAGE_KEY);

  if (!persisted) {
    return sortAppointments(buildSeedAppointments());
  }

  try {
    const parsed = JSON.parse(persisted) as Appointment[];
    if (!Array.isArray(parsed)) {
      return sortAppointments(buildSeedAppointments());
    }

    return sortAppointments(parsed);
  } catch {
    return sortAppointments(buildSeedAppointments());
  }
};

const initialState: AppointmentsState = {
  items: loadInitialAppointments(),
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    addAppointment: {
      reducer: (state, action: PayloadAction<Appointment>) => {
        state.items = sortAppointments([...state.items, action.payload]);
      },
      prepare: (draft: AppointmentDraft) => ({
        payload: {
          id: nanoid(),
          ...draft,
        },
      }),
    },
    updateAppointment: (state, action: PayloadAction<Appointment>) => {
      state.items = sortAppointments(
        state.items.map((appointment) =>
          appointment.id === action.payload.id ? action.payload : appointment,
        ),
      );
    },
    deleteAppointment: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((appointment) => appointment.id !== action.payload);
    },
  },
});

export const { addAppointment, updateAppointment, deleteAppointment } = appointmentsSlice.actions;
export default appointmentsSlice.reducer;
