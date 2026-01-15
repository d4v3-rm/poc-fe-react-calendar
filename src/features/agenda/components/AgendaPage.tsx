import { Col, Layout, Row } from 'antd';
import AgendaToolbar from './AgendaToolbar';
import AppointmentFormModal from './AppointmentFormModal';
import UpcomingPanel from './UpcomingPanel';
import { pageContentStyle } from '../../../theme/layout';
import { useAgendaController } from '../hooks/useAgendaController';
import AgendaViewSwitcher from './AgendaViewSwitcher';

const AgendaPage = () => {
  const agenda = useAgendaController();
  const { Content } = Layout;

  return (
    <Layout>
      <Content style={pageContentStyle}>
        <AgendaToolbar
          view={agenda.currentView}
          focusedDate={agenda.focusedDate}
          searchQuery={agenda.searchQuery}
          colorFilter={agenda.colorFilter}
          onViewChange={agenda.setCalendarView}
          onPrevious={agenda.goPrevious}
          onNext={agenda.goNext}
          onToday={agenda.goToday}
          onFocusDate={agenda.focusDate}
          onSearchQueryChange={agenda.setSearchQuery}
          onColorFilterChange={agenda.setColorFilter}
          onClearFilters={agenda.clearFilters}
          onCreate={() => agenda.openCreateModal(agenda.focusedDate.hour(9), agenda.focusedDate.hour(10))}
        />

        <Row gutter={[16, 16]} align="top">
          <Col flex="1 1 840px">
            <AgendaViewSwitcher view={agenda.currentView} viewProps={agenda.viewProps} />
          </Col>
          <Col flex="0 1 360px">
            <UpcomingPanel
              appointments={agenda.appointments}
              focusedDate={agenda.focusedDate}
              currentView={agenda.currentView}
              onEdit={agenda.openEditModal}
              onDelete={agenda.deleteAppointmentById}
            />
          </Col>
        </Row>
      </Content>

      <AppointmentFormModal
        open={agenda.modalOpen}
        appointment={agenda.editingAppointment}
        initialRange={agenda.draftRange}
        onCancel={agenda.closeModal}
        onSubmit={agenda.submitAppointment}
        onDelete={agenda.deleteAppointmentById}
      />
    </Layout>
  );
};

export default AgendaPage;
