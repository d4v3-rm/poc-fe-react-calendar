import { ClockCircleOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Empty, List, Space, Tag, Typography } from 'antd';
import dayjs, { appointmentOverlapsRange, sortByStartDate } from '../../lib/date';
import type { AgendaViewProps } from './ViewTypes';

const DayView = ({ focusedDate, appointments, onEdit, onCreateAt }: AgendaViewProps) => {
  const dayStart = focusedDate.startOf('day');
  const dayEnd = dayStart.add(1, 'day');

  const dayAppointments = sortByStartDate(
    appointments.filter((appointment) => appointmentOverlapsRange(appointment, dayStart, dayEnd)),
  );

  return (
    <Card
      className="agenda-view-card"
      title={
        <Space>
          <ClockCircleOutlined />
          <span>Agenda giornaliera</span>
        </Space>
      }
      extra={
        <Button
          type="link"
          icon={<PlusOutlined />}
          onClick={() => onCreateAt(focusedDate.hour(9).minute(0), focusedDate.hour(10).minute(0))}
        >
          Nuovo
        </Button>
      }
    >
      {dayAppointments.length === 0 ? (
        <Empty description="Nessun impegno per questa giornata" />
      ) : (
        <List
          itemLayout="vertical"
          dataSource={dayAppointments}
          renderItem={(appointment) => {
            const timeLabel = appointment.allDay
              ? 'Tutto il giorno'
              : `${dayjs(appointment.start).format('HH:mm')} - ${dayjs(appointment.end).format('HH:mm')}`;

            return (
              <List.Item
                className="appointment-list-item"
                actions={[
                  <Button
                    key="edit"
                    type="link"
                    icon={<EditOutlined />}
                    onClick={() => onEdit(appointment)}
                  >
                    Modifica
                  </Button>,
                ]}
              >
                <Space size={12} align="start" style={{ width: '100%' }}>
                  <Tag color={appointment.color} bordered={false} className="appointment-tag-dot" />
                  <div className="appointment-body">
                    <Typography.Text strong>{appointment.title}</Typography.Text>
                    <Typography.Text type="secondary">{timeLabel}</Typography.Text>
                    {appointment.location ? (
                      <Typography.Text type="secondary">{appointment.location}</Typography.Text>
                    ) : null}
                    {appointment.description ? (
                      <Typography.Paragraph className="appointment-description" ellipsis={{ rows: 2 }}>
                        {appointment.description}
                      </Typography.Paragraph>
                    ) : null}
                  </div>
                </Space>
              </List.Item>
            );
          }}
        />
      )}
    </Card>
  );
};

export default DayView;
