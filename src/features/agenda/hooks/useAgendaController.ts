import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Dayjs } from 'dayjs';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  addAppointment,
  APPOINTMENTS_STORAGE_KEY,
  deleteAppointment,
  updateAppointment,
} from '../../../features/appointments/appointmentsSlice';
import type {
  Appointment,
  AppointmentDraft,
  AppointmentDropPayload,
} from '../../../features/appointments/types';
import {
  goToNext,
  goToPrevious,
  goToToday,
  setFocusedDate,
  setView,
} from '../../../features/calendar/calendarSlice';
import dayjs, { type CalendarView } from '../../../lib/date';
import type { AgendaViewProps } from '../views/ViewTypes';
import {
  defaultAgendaFilters,
  filterAppointments,
  type AppointmentColorFilter,
} from '../utils/filters';
import { buildRescheduledAppointment } from '../utils/reschedule';

export interface DraftRange {
  start: Dayjs;
  end: Dayjs;
  allDay: boolean;
}

export interface AgendaController {
  currentView: CalendarView;
  focusedDate: Dayjs;
  appointments: Appointment[];
  searchQuery: string;
  colorFilter: AppointmentColorFilter;
  modalOpen: boolean;
  editingAppointment: Appointment | null;
  draftRange: DraftRange | null;
  viewProps: AgendaViewProps;
  setCalendarView: (view: CalendarView) => void;
  goPrevious: () => void;
  goNext: () => void;
  goToday: () => void;
  focusDate: (date: Dayjs, view?: CalendarView) => void;
  setSearchQuery: (query: string) => void;
  setColorFilter: (color: AppointmentColorFilter) => void;
  clearFilters: () => void;
  openCreateModal: (start?: Dayjs, end?: Dayjs, allDay?: boolean) => void;
  openEditModal: (appointment: Appointment) => void;
  closeModal: () => void;
  deleteAppointmentById: (id: string) => void;
  submitAppointment: (draft: AppointmentDraft, id?: string) => void;
  dropAppointmentAt: (payload: AppointmentDropPayload, targetDate: Dayjs) => void;
}

export const useAgendaController = (): AgendaController => {
  const dispatch = useAppDispatch();
  const { currentView, focusedDate: focusedDateIso } = useAppSelector((state) => state.calendar);
  const appointments = useAppSelector((state) => state.appointments.items);
  const focusedDate = useMemo(() => dayjs(focusedDateIso), [focusedDateIso]);
  const [searchQuery, setSearchQuery] = useState(defaultAgendaFilters.search);
  const [colorFilter, setColorFilter] = useState<AppointmentColorFilter>(defaultAgendaFilters.color);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [draftRange, setDraftRange] = useState<DraftRange | null>(null);

  useEffect(() => {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

  const filteredAppointments = useMemo(
    () => filterAppointments(appointments, { search: searchQuery, color: colorFilter }),
    [appointments, colorFilter, searchQuery],
  );

  const focusDate = useCallback(
    (date: Dayjs, view?: CalendarView) => {
      dispatch(setFocusedDate(date.toISOString()));
      if (view) {
        dispatch(setView(view));
      }
    },
    [dispatch],
  );

  const openCreateModal = useCallback(
    (start?: Dayjs, end?: Dayjs, allDay = false) => {
      const defaultStart = start ?? focusedDate.startOf('day').hour(9).minute(0);
      const defaultEnd = end ?? defaultStart.add(1, 'hour');

      setEditingAppointment(null);
      setDraftRange({ start: defaultStart, end: defaultEnd, allDay });
      setModalOpen(true);
    },
    [focusedDate],
  );

  const openEditModal = useCallback(
    (appointment: Appointment) => {
      const sourceId = appointment.sourceId ?? appointment.id;
      const sourceAppointment =
        appointments.find((currentAppointment) => currentAppointment.id === sourceId) ?? appointment;

      setEditingAppointment(sourceAppointment);
      setDraftRange(null);
      setModalOpen(true);
    },
    [appointments],
  );

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingAppointment(null);
    setDraftRange(null);
  }, []);

  const deleteAppointmentById = useCallback(
    (id: string) => {
      const fallbackSourceId = id.includes('__') ? id.split('__')[0] : id;
      const sourceId = appointments.some((appointment) => appointment.id === id) ? id : fallbackSourceId;

      dispatch(deleteAppointment(sourceId));

      if (editingAppointment?.id === sourceId) {
        closeModal();
      }
    },
    [appointments, closeModal, dispatch, editingAppointment?.id],
  );

  const submitAppointment = useCallback(
    (draft: AppointmentDraft, id?: string) => {
      if (id) {
        dispatch(updateAppointment({ id, ...draft }));
      } else {
        dispatch(addAppointment(draft));
      }

      closeModal();
    },
    [closeModal, dispatch],
  );

  const dropAppointmentAt = useCallback(
    (payload: AppointmentDropPayload, targetDate: Dayjs) => {
      const sourceId = payload.sourceId || payload.appointmentId;
      const sourceAppointment = appointments.find((appointment) => appointment.id === sourceId);

      if (!sourceAppointment) {
        return;
      }

      const updated = buildRescheduledAppointment(sourceAppointment, payload, targetDate);
      dispatch(updateAppointment(updated));
    },
    [appointments, dispatch],
  );

  const viewProps = useMemo<AgendaViewProps>(
    () => ({
      focusedDate,
      appointments: filteredAppointments,
      onEdit: openEditModal,
      onCreateAt: openCreateModal,
      onFocusDate: focusDate,
      onDropAppointment: dropAppointmentAt,
    }),
    [dropAppointmentAt, filteredAppointments, focusDate, focusedDate, openCreateModal, openEditModal],
  );

  return {
    currentView,
    focusedDate,
    appointments: filteredAppointments,
    searchQuery,
    colorFilter,
    modalOpen,
    editingAppointment,
    draftRange,
    viewProps,
    setCalendarView: (view: CalendarView) => dispatch(setView(view)),
    goPrevious: () => dispatch(goToPrevious()),
    goNext: () => dispatch(goToNext()),
    goToday: () => dispatch(goToToday()),
    focusDate,
    setSearchQuery,
    setColorFilter,
    clearFilters: () => {
      setSearchQuery(defaultAgendaFilters.search);
      setColorFilter(defaultAgendaFilters.color);
    },
    openCreateModal,
    openEditModal,
    closeModal,
    deleteAppointmentById,
    submitAppointment,
    dropAppointmentAt,
  };
};
