import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Space, Tag, Typography } from 'antd';
import dayjs, { appointmentOverlapsRange, sortByStartDate } from '../../lib/date';
import type { AgendaViewProps } from './ViewTypes';

const WeekView = ({ focusedDate, appointments, onCreateAt, onEdit }: AgendaViewProps) => {
  const weekStart = focusedDate.startOf('isoWeek');
  const days = Array.from({ length: 7 }, (_, index) => weekStart.add(index, 'day'));

  return (
    <Card
      className="agenda-view-card"
      title={
        <Space>
          <CalendarOutlined />
          <span>Vista settimanale</span>
        </Space>
      }
    >
      <div className="week-grid">
        {days.map((day) => {
          const dayStart = day.startOf('day');
          const dayEnd = dayStart.add(1, 'day');

          const dayAppointments = sortByStartDate(
            appointments.filter((appointment) => appointmentOverlapsRange(appointment, dayStart, dayEnd)),
          );

          return (
            <div
              key={day.toISOString()}
              className={`week-day-column ${day.isSame(dayjs(), 'day') ? 'week-day-column-today' : ''}`}
            >
              <div className="week-day-header">
                <div>
                  <Typography.Text className="week-day-name">{day.format('ddd')}</Typography.Text>
                  <Typography.Title level={5}>{day.format('D')}</Typography.Title>
                </div>
                <Button
                  type="text"
                  icon={<PlusOutlined />}
                  onClick={() => onCreateAt(day.hour(9).minute(0), day.hour(10).minute(0))}
                />
              </div>

              {dayAppointments.length === 0 ? (
                <div className="week-day-empty">
                  <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nessun impegno" />
                </div>
              ) : (
                <div className="week-events-list">
                  {dayAppointments.map((appointment) => {
                    const timeLabel = appointment.allDay
                      ? 'Tutto il giorno'
                      : `${dayjs(appointment.start).format('HH:mm')} - ${dayjs(appointment.end).format('HH:mm')}`;

                    return (
                      <button
                        key={appointment.id}
                        type="button"
                        className="week-event-item"
                        onClick={() => onEdit(appointment)}
                      >
                        <Tag color={appointment.color} bordered={false} className="week-event-tag" />
                        <div>
                          <Typography.Text strong>{appointment.title}</Typography.Text>
                          <Typography.Text type="secondary">{timeLabel}</Typography.Text>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default WeekView;
