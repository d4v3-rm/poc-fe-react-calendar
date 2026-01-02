import { PlusOutlined } from '@ant-design/icons';
import { Button, Card, Space, Typography } from 'antd';
import dayjs, { appointmentOverlapsRange, sortByStartDate } from '../../lib/date';
import type { AgendaViewProps } from './ViewTypes';

const MonthView = ({ focusedDate, appointments, onCreateAt, onEdit, onFocusDate }: AgendaViewProps) => {
  const monthStart = focusedDate.startOf('month');
  const gridStart = monthStart.startOf('isoWeek');
  const gridDays = Array.from({ length: 42 }, (_, index) => gridStart.add(index, 'day'));
  const weekLabels = Array.from({ length: 7 }, (_, index) => gridStart.add(index, 'day').format('ddd'));

  return (
    <Card
      className="agenda-view-card"
      title={
        <Space>
          <span>Vista mensile</span>
        </Space>
      }
    >
      <div className="month-grid-wrapper">
        <div className="month-weekday-row">
          {weekLabels.map((label) => (
            <Typography.Text key={label} className="month-weekday-label">
              {label}
            </Typography.Text>
          ))}
        </div>

        <div className="month-grid">
          {gridDays.map((day) => {
            const dayStart = day.startOf('day');
            const dayEnd = dayStart.add(1, 'day');
            const dayAppointments = sortByStartDate(
              appointments.filter((appointment) => appointmentOverlapsRange(appointment, dayStart, dayEnd)),
            );
            const isOutsideMonth = day.month() !== focusedDate.month();

            return (
              <div
                key={day.toISOString()}
                className={`month-day-cell ${isOutsideMonth ? 'month-day-cell-muted' : ''} ${
                  day.isSame(dayjs(), 'day') ? 'month-day-cell-today' : ''
                }`}
              >
                <div className="month-day-head">
                  <Button
                    type="text"
                    className="month-day-number"
                    onClick={() => onFocusDate(day, 'day')}
                  >
                    {day.format('D')}
                  </Button>
                  <Button
                    type="text"
                    icon={<PlusOutlined />}
                    onClick={() => onCreateAt(day.hour(9).minute(0), day.hour(10).minute(0))}
                  />
                </div>

                <div className="month-day-events">
                  {dayAppointments.slice(0, 3).map((appointment) => {
                    const hourLabel = appointment.allDay ? 'All day' : dayjs(appointment.start).format('HH:mm');

                    return (
                      <button
                        key={appointment.id}
                        type="button"
                        className="month-event-chip"
                        onClick={() => onEdit(appointment)}
                      >
                        <span className="month-event-chip-color" style={{ backgroundColor: appointment.color }} />
                        <span>{`${hourLabel} ${appointment.title}`}</span>
                      </button>
                    );
                  })}
                  {dayAppointments.length > 3 ? (
                    <Typography.Text type="secondary" className="month-event-more">
                      +{dayAppointments.length - 3} altri
                    </Typography.Text>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
};

export default MonthView;
