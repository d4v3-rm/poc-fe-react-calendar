import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Card, Divider, Empty, List, Space, Tag, Typography } from 'antd';
import type { Dayjs } from 'dayjs';
import type { Appointment } from '../features/appointments/types';
import dayjs, {
  appointmentOverlapsRange,
  formatViewTitle,
  getRangeForView,
  sortByStartDate,
  type CalendarView,
} from '../lib/date';

interface UpcomingPanelProps {
  appointments: Appointment[];
  focusedDate: Dayjs;
  currentView: CalendarView;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
}

const renderTime = (appointment: Appointment): string => {
  if (appointment.allDay) {
    return `${dayjs(appointment.start).format('D MMM')} • Tutto il giorno`;
  }

  return `${dayjs(appointment.start).format('D MMM HH:mm')} - ${dayjs(appointment.end).format('HH:mm')}`;
};

const UpcomingPanel = ({ appointments, focusedDate, currentView, onEdit, onDelete }: UpcomingPanelProps) => {
  const now = dayjs();
  const visibleRange = getRangeForView(currentView, focusedDate);

  const currentRangeAppointments = sortByStartDate(
    appointments.filter((appointment) =>
      appointmentOverlapsRange(appointment, visibleRange.start, visibleRange.end),
    ),
  );

  const upcomingAppointments = sortByStartDate(
    appointments.filter((appointment) => dayjs(appointment.end).isAfter(now)),
  ).slice(0, 8);

  return (
    <Card className="side-panel-card" title="Dettagli agenda">
      <Typography.Text type="secondary">Periodo attivo: {formatViewTitle(currentView, focusedDate)}</Typography.Text>

      <Divider />

      <Typography.Title level={5}>Nel periodo ({currentRangeAppointments.length})</Typography.Title>
      {currentRangeAppointments.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nessun impegno" />
      ) : (
        <List
          className="side-panel-list"
          itemLayout="horizontal"
          dataSource={currentRangeAppointments}
          renderItem={(appointment) => (
            <List.Item
              actions={[
                <Button
                  key="edit"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => onEdit(appointment)}
                />,
                <Button
                  key="delete"
                  type="text"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => onDelete(appointment.id)}
                />,
              ]}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Tag color={appointment.color} bordered={false} className="side-tag" />
                    <Typography.Text strong>{appointment.title}</Typography.Text>
                  </Space>
                }
                description={
                  <>
                    <Typography.Text type="secondary">{renderTime(appointment)}</Typography.Text>
                    {appointment.location ? (
                      <Typography.Text type="secondary"> • {appointment.location}</Typography.Text>
                    ) : null}
                  </>
                }
              />
            </List.Item>
          )}
        />
      )}

      <Divider />

      <Typography.Title level={5}>Prossimi appuntamenti</Typography.Title>
      {upcomingAppointments.length === 0 ? (
        <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nessun appuntamento futuro" />
      ) : (
        <List
          className="side-panel-list"
          itemLayout="horizontal"
          dataSource={upcomingAppointments}
          renderItem={(appointment) => (
            <List.Item
              actions={[
                <Button
                  key="edit"
                  type="text"
                  icon={<EditOutlined />}
                  onClick={() => onEdit(appointment)}
                />,
              ]}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Tag color={appointment.color} bordered={false} className="side-tag" />
                    <Typography.Text>{appointment.title}</Typography.Text>
                  </Space>
                }
                description={renderTime(appointment)}
              />
            </List.Item>
          )}
        />
      )}
    </Card>
  );
};

export default UpcomingPanel;
