import { ClockCircleOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Card, Empty, Flex, List, Space, Tag, Typography } from 'antd';
import { useTranslation } from 'react-i18next';
import { useAppearance } from '../../../app/providers/AppearanceContext';
import dayjs, {
  appointmentOverlapsRange,
  expandRecurringAppointmentsInRange,
  sortByStartDate,
} from '../../../lib/date';
import {
  contentFullWidthStyle,
  eventDotTagStyle,
  paragraphNoMarginStyle,
  surfaceCardStyle,
} from '../../../theme/layout';
import { getAppointmentDropPayload, setAppointmentDragData } from '../utils/dragAndDrop';
import type { AgendaViewProps } from './ViewTypes';

const DayView = ({ focusedDate, appointments, onEdit, onCreateAt, onDropAppointment }: AgendaViewProps) => {
  const { t } = useTranslation();
  const { mode } = useAppearance();
  const dayStart = focusedDate.startOf('day');
  const dayEnd = dayStart.add(1, 'day');

  const dayScopeAppointments = expandRecurringAppointmentsInRange(appointments, dayStart, dayEnd);
  const dayAppointments = sortByStartDate(
    dayScopeAppointments.filter((appointment) => appointmentOverlapsRange(appointment, dayStart, dayEnd)),
  );

  return (
    <Card
      style={surfaceCardStyle(mode)}
      onDragOver={(event) => {
        event.preventDefault();
      }}
      onDrop={(event) => {
        const payload = getAppointmentDropPayload(event);
        if (!payload) {
          return;
        }

        onDropAppointment(payload, focusedDate);
      }}
      title={
        <Space>
          <ClockCircleOutlined />
          <Typography.Text strong>{t('views.day.title')}</Typography.Text>
        </Space>
      }
      extra={
        <Button
          type="link"
          icon={<PlusOutlined />}
          onClick={() => onCreateAt(focusedDate.hour(9).minute(0), focusedDate.hour(10).minute(0))}
        >
          {t('common.newShort')}
        </Button>
      }
    >
      {dayAppointments.length === 0 ? (
        <Empty description={t('views.day.empty')} />
      ) : (
        <List
          itemLayout="vertical"
          dataSource={dayAppointments}
          renderItem={(appointment) => {
            const timeLabel = appointment.allDay
              ? t('common.allDay')
              : `${dayjs(appointment.start).format('HH:mm')} - ${dayjs(appointment.end).format('HH:mm')}`;

            return (
              <List.Item
                draggable
                onDragStart={(event) => setAppointmentDragData(event, appointment)}
                actions={[
                  <Button
                    key="edit"
                    type="link"
                    icon={<EditOutlined />}
                    onClick={() => onEdit(appointment)}
                  >
                    {t('common.edit')}
                  </Button>,
                ]}
              >
                <Flex gap={12} align="flex-start">
                  <Tag color={appointment.color} bordered={false} style={eventDotTagStyle} />
                  <Flex vertical gap={2} style={contentFullWidthStyle}>
                    <Typography.Text strong>{appointment.title}</Typography.Text>
                    <Typography.Text type="secondary">{timeLabel}</Typography.Text>
                    {appointment.location ? (
                      <Typography.Text type="secondary">{appointment.location}</Typography.Text>
                    ) : null}
                    {appointment.description ? (
                      <Typography.Paragraph style={paragraphNoMarginStyle} ellipsis={{ rows: 2 }}>
                        {appointment.description}
                      </Typography.Paragraph>
                    ) : null}
                  </Flex>
                </Flex>
              </List.Item>
            );
          }}
        />
      )}
    </Card>
  );
};

export default DayView;
