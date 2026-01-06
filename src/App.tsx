import { Layout } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import AgendaToolbar from './components/AgendaToolbar';
import AppointmentFormModal from './components/AppointmentFormModal';
import UpcomingPanel from './components/UpcomingPanel';
import DayView from './components/views/DayView';
import MonthView from './components/views/MonthView';
import WeekView from './components/views/WeekView';
import YearView from './components/views/YearView';
import { useAppDispatch, useAppSelector } from './app/hooks';
import {
  addAppointment,
  APPOINTMENTS_STORAGE_KEY,
  deleteAppointment,
  updateAppointment,
} from './features/appointments/appointmentsSlice';
import type { Appointment, AppointmentDraft } from './features/appointments/types';
import {
  goToNext,
  goToPrevious,
  goToToday,
  setFocusedDate,
  setView,
} from './features/calendar/calendarSlice';
import dayjs, { type CalendarView } from './lib/date';
import './App.css';

const { Content } = Layout;

interface DraftRange {
  start: dayjs.Dayjs;
  end: dayjs.Dayjs;
  allDay: boolean;
}

function App() {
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

  const handleFocusDate = (date: dayjs.Dayjs, view?: CalendarView) => {
    dispatch(setFocusedDate(date.toISOString()));
    if (view) {
      dispatch(setView(view));
    }
  };

  const openCreateModal = (start?: dayjs.Dayjs, end?: dayjs.Dayjs, allDay = false) => {
    const defaultStart = start ?? focusedDate.startOf('day').hour(9).minute(0);
    const defaultEnd = end ?? defaultStart.add(1, 'hour');

    setEditingAppointment(null);
    setDraftRange({
      start: defaultStart,
      end: defaultEnd,
      allDay,
    });
    setModalOpen(true);
  };

  const openEditModal = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setDraftRange(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingAppointment(null);
    setDraftRange(null);
  };

  const handleDelete = (id: string) => {
    dispatch(deleteAppointment(id));

    if (editingAppointment?.id === id) {
      closeModal();
    }
  };

  const handleSubmitAppointment = (draft: AppointmentDraft, id?: string) => {
    if (id) {
      dispatch(
        updateAppointment({
          id,
          ...draft,
        }),
      );
    } else {
      dispatch(addAppointment(draft));
    }

    closeModal();
  };

  const viewProps = {
    focusedDate,
    appointments,
    onEdit: openEditModal,
    onCreateAt: openCreateModal,
    onFocusDate: handleFocusDate,
  };

  const activeView = (() => {
    if (currentView === 'day') {
      return <DayView {...viewProps} />;
    }

    if (currentView === 'week') {
      return <WeekView {...viewProps} />;
    }

    if (currentView === 'month') {
      return <MonthView {...viewProps} />;
    }

    return <YearView {...viewProps} />;
  })();

  return (
    <Layout className="app-shell">
      <Content className="app-content">
        <AgendaToolbar
          view={currentView}
          focusedDate={focusedDate}
          onViewChange={(view) => dispatch(setView(view))}
          onPrevious={() => dispatch(goToPrevious())}
          onNext={() => dispatch(goToNext())}
          onToday={() => dispatch(goToToday())}
          onFocusDate={(date) => handleFocusDate(date)}
          onCreate={() => openCreateModal(focusedDate.hour(9), focusedDate.hour(10))}
        />

        <div className="content-grid">
          <div className="content-main">{activeView}</div>
          <div className="content-side">
            <UpcomingPanel
              appointments={appointments}
              focusedDate={focusedDate}
              currentView={currentView}
              onEdit={openEditModal}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </Content>

      <AppointmentFormModal
        open={modalOpen}
        appointment={editingAppointment}
        initialRange={draftRange}
        onCancel={closeModal}
        onSubmit={handleSubmitAppointment}
        onDelete={handleDelete}
      />
    </Layout>
  );
}

export default App;
