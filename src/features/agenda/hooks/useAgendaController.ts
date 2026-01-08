import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Dayjs } from 'dayjs';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import {
  addAppointment,
  APPOINTMENTS_STORAGE_KEY,
  deleteAppointment,
  updateAppointment,
} from '../../../features/appointments/appointmentsSlice';
import type { Appointment, AppointmentDraft } from '../../../features/appointments/types';
import {
  goToNext,
  goToPrevious,
  goToToday,
  setFocusedDate,
  setView,
} from '../../../features/calendar/calendarSlice';
import dayjs, { type CalendarView } from '../../../lib/date';
import type { AgendaViewProps } from '../views/ViewTypes';

export interface DraftRange {
  start: Dayjs;
  end: Dayjs;
  allDay: boolean;
}

export interface AgendaController {
  currentView: CalendarView;
  focusedDate: Dayjs;
  appointments: Appointment[];
  modalOpen: boolean;
  editingAppointment: Appointment | null;
  draftRange: DraftRange | null;
  viewProps: AgendaViewProps;
  setCalendarView: (view: CalendarView) => void;
  goPrevious: () => void;
  goNext: () => void;
  goToday: () => void;
  focusDate: (date: Dayjs, view?: CalendarView) => void;
  openCreateModal: (start?: Dayjs, end?: Dayjs, allDay?: boolean) => void;
  openEditModal: (appointment: Appointment) => void;
  closeModal: () => void;
  deleteAppointmentById: (id: string) => void;
  submitAppointment: (draft: AppointmentDraft, id?: string) => void;
}

export const useAgendaController = (): AgendaController => {
  const dispatch = useAppDispatch();
  const { currentView, focusedDate: focusedDateIso } = useAppSelector((state) => state.calendar);
  const appointments = useAppSelector((state) => state.appointments.items);
  const focusedDate = useMemo(() => dayjs(focusedDateIso), [focusedDateIso]);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  const [draftRange, setDraftRange] = useState<DraftRange | null>(null);

  useEffect(() => {
    window.localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(appointments));
  }, [appointments]);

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

  const openEditModal = useCallback((appointment: Appointment) => {
    setEditingAppointment(appointment);
    setDraftRange(null);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingAppointment(null);
    setDraftRange(null);
  }, []);

  const deleteAppointmentById = useCallback(
    (id: string) => {
      dispatch(deleteAppointment(id));

      if (editingAppointment?.id === id) {
        closeModal();
      }
    },
    [closeModal, dispatch, editingAppointment?.id],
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

  const viewProps = useMemo<AgendaViewProps>(
    () => ({
      focusedDate,
      appointments,
      onEdit: openEditModal,
      onCreateAt: openCreateModal,
      onFocusDate: focusDate,
    }),
    [appointments, focusDate, focusedDate, openCreateModal, openEditModal],
  );

  return {
    currentView,
    focusedDate,
    appointments,
    modalOpen,
    editingAppointment,
    draftRange,
    viewProps,
    setCalendarView: (view: CalendarView) => dispatch(setView(view)),
    goPrevious: () => dispatch(goToPrevious()),
    goNext: () => dispatch(goToNext()),
    goToday: () => dispatch(goToToday()),
    focusDate,
    openCreateModal,
    openEditModal,
    closeModal,
    deleteAppointmentById,
    submitAppointment,
  };
};
