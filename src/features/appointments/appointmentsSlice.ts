import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import dayjs, { defaultRecurrenceRule, normalizeLocale, normalizeRecurrenceRule } from '../../lib/date';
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
      recurrence: { ...defaultRecurrenceRule },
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
      recurrence: { ...defaultRecurrenceRule },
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
      recurrence: { ...defaultRecurrenceRule },
    },
  ];
};

const sortAppointments = (items: Appointment[]): Appointment[] => {
  return [...items].sort((a, b) => dayjs(a.start).valueOf() - dayjs(b.start).valueOf());
};

const normalizePersistedAppointments = (value: unknown): Appointment[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => {
      if (!item || typeof item !== 'object') {
        return null;
      }

      const candidate = item as Partial<Appointment>;
      if (
        typeof candidate.id !== 'string' ||
        typeof candidate.title !== 'string' ||
        typeof candidate.description !== 'string' ||
        typeof candidate.location !== 'string' ||
        typeof candidate.start !== 'string' ||
        typeof candidate.end !== 'string' ||
        typeof candidate.allDay !== 'boolean' ||
        typeof candidate.color !== 'string'
      ) {
        return null;
      }

      const start = dayjs(candidate.start);
      const end = dayjs(candidate.end);
      if (!start.isValid() || !end.isValid()) {
        return null;
      }

      return {
        id: candidate.id,
        title: candidate.title,
        description: candidate.description,
        location: candidate.location,
        start: start.toISOString(),
        end: end.toISOString(),
        allDay: candidate.allDay,
        color: candidate.color,
        recurrence: normalizeRecurrenceRule(candidate.recurrence),
      } satisfies Appointment;
    })
    .filter((appointment): appointment is Appointment => appointment !== null);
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
    const parsed = JSON.parse(persisted) as unknown;
    if (!Array.isArray(parsed)) {
      return sortAppointments(buildSeedAppointments());
    }

    if (parsed.length === 0) {
      return [];
    }

    const normalized = normalizePersistedAppointments(parsed);
    if (normalized.length === 0) {
      return sortAppointments(buildSeedAppointments());
    }

    return sortAppointments(normalized);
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
          recurrence: normalizeRecurrenceRule(draft.recurrence),
        },
      }),
    },
    updateAppointment: (state, action: PayloadAction<Appointment>) => {
      state.items = sortAppointments(
        state.items.map((appointment) =>
          appointment.id === action.payload.id
            ? { ...action.payload, recurrence: normalizeRecurrenceRule(action.payload.recurrence) }
            : appointment,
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
