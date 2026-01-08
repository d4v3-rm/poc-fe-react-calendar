import { CalendarOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Col, Empty, Flex, Row, Space, Tag, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import dayjs, { appointmentOverlapsRange, sortByStartDate } from '../../../lib/date';
import { eventDotTagStyle, softEventButtonStyle, surfaceCardStyle } from '../../../theme/layout';
import type { AgendaViewProps } from './ViewTypes';

const WeekView = ({ focusedDate, appointments, onCreateAt, onEdit }: AgendaViewProps) => {
  const { t } = useTranslation();
  const weekStart = focusedDate.startOf('isoWeek');
  const days = Array.from({ length: 7 }, (_, index) => weekStart.add(index, 'day'));

  return (
    <Card
      style={surfaceCardStyle}
      title={
        <Space>
          <CalendarOutlined />
          <Typography.Text strong>{t('views.week.title')}</Typography.Text>
        </Space>
      }
    >
      <Row gutter={[10, 10]}>
        {days.map((day) => {
          const dayStart = day.startOf('day');
          const dayEnd = dayStart.add(1, 'day');
          const isToday = day.isSame(dayjs(), 'day');

          const dayAppointments = sortByStartDate(
            appointments.filter((appointment) => appointmentOverlapsRange(appointment, dayStart, dayEnd)),
          );

          return (
            <Col key={day.toISOString()} flex="1 0 220px">
              <Card
                size="small"
                style={{
                  minHeight: 260,
                  borderColor: isToday ? '#2b7fff' : '#dde6f1',
                  boxShadow: isToday ? '0 0 0 1px rgba(43,127,255,0.18)' : 'none',
                }}
              >
                <Flex justify="space-between" align="flex-start" gap={8}>
                  <Flex vertical gap={0}>
                    <Typography.Text type="secondary" style={{ textTransform: 'uppercase', fontSize: 11 }}>
                      {day.format('ddd')}
                    </Typography.Text>
                    <Typography.Title level={5} style={{ margin: 0 }}>
                      {day.format('D')}
                    </Typography.Title>
                  </Flex>
                  <Button
                    type="text"
                    icon={<PlusOutlined />}
                    onClick={() => onCreateAt(day.hour(9).minute(0), day.hour(10).minute(0))}
                  />
                </Flex>

                {dayAppointments.length === 0 ? (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={t('views.week.empty')}
                    style={{ marginBlock: 20 }}
                  />
                ) : (
                  <Flex vertical gap={8} style={{ marginTop: 8 }}>
                    {dayAppointments.map((appointment) => {
                      const timeLabel = appointment.allDay
                        ? t('common.allDay')
                        : `${dayjs(appointment.start).format('HH:mm')} - ${dayjs(appointment.end).format('HH:mm')}`;

                      return (
                        <Button
                          key={appointment.id}
                          type="text"
                          block
                          onClick={() => onEdit(appointment)}
                          style={softEventButtonStyle}
                        >
                          <Flex gap={8} align="flex-start">
                            <Tag color={appointment.color} bordered={false} style={eventDotTagStyle} />
                            <Flex vertical gap={0} style={{ width: '100%' }}>
                              <Typography.Text strong>{appointment.title}</Typography.Text>
                              <Typography.Text type="secondary">{timeLabel}</Typography.Text>
                            </Flex>
                          </Flex>
                        </Button>
                      );
                    })}
                  </Flex>
                )}
              </Card>
            </Col>
          );
        })}
      </Row>
    </Card>
  );
};

export default WeekView;
