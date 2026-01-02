import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Col, Empty, Row, Space, Tag, Typography } from 'antd';
import dayjs, { appointmentOverlapsRange, sortByStartDate } from '../../lib/date';
import type { AgendaViewProps } from './ViewTypes';

const YearView = ({ focusedDate, appointments, onCreateAt, onEdit, onFocusDate }: AgendaViewProps) => {
  const yearStart = focusedDate.startOf('year');
  const months = Array.from({ length: 12 }, (_, index) => yearStart.add(index, 'month'));

  return (
    <Card
      className="agenda-view-card"
      title={
        <Space>
          <CalendarOutlined />
          <span>Vista annuale</span>
        </Space>
      }
    >
      <Row gutter={[12, 12]}>
        {months.map((monthDate) => {
          const monthStart = monthDate.startOf('month');
          const monthEnd = monthStart.add(1, 'month');
          const monthAppointments = sortByStartDate(
            appointments.filter((appointment) => appointmentOverlapsRange(appointment, monthStart, monthEnd)),
          );

          return (
            <Col xs={24} sm={12} xl={8} key={monthDate.toISOString()}>
              <Card
                size="small"
                className={`year-month-card ${monthDate.isSame(dayjs(), 'month') ? 'year-month-card-current' : ''}`}
                title={monthDate.format('MMMM')}
                extra={
                  <Space size={4}>
                    <Button type="text" size="small" onClick={() => onFocusDate(monthDate, 'month')}>
                      Apri
                    </Button>
                    <Button
                      type="text"
                      size="small"
                      icon={<PlusOutlined />}
                      onClick={() => onCreateAt(monthDate.startOf('month').hour(9), monthDate.startOf('month').hour(10))}
                    />
                  </Space>
                }
              >
                <Typography.Text type="secondary">{monthAppointments.length} impegni</Typography.Text>

                {monthAppointments.length === 0 ? (
                  <div className="year-month-empty">
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="Nessun evento" />
                  </div>
                ) : (
                  <div className="year-month-events">
                    {monthAppointments.slice(0, 3).map((appointment) => (
                      <button
                        key={appointment.id}
                        type="button"
                        className="year-month-event"
                        onClick={() => onEdit(appointment)}
                      >
                        <Tag color={appointment.color} bordered={false} className="year-month-tag" />
                        <div>
                          <Typography.Text strong>{appointment.title}</Typography.Text>
                          <Typography.Text type="secondary">
                            {appointment.allDay
                              ? dayjs(appointment.start).format('D MMM')
                              : `${dayjs(appointment.start).format('D MMM HH:mm')}`}
                          </Typography.Text>
                        </div>
                      </button>
                    ))}
                    {monthAppointments.length > 3 ? (
                      <Typography.Text type="secondary" className="year-month-more">
                        +{monthAppointments.length - 3} altri
                      </Typography.Text>
                    ) : null}
                  </div>
                )}
              </Card>
            </Col>
          );
        })}
      </Row>
    </Card>
  );
};

export default YearView;
