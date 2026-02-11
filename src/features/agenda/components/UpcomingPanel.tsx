import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Divider,
  Empty,
  List,
  Space,
  Tag,
  Typography,
} from "antd";
import type { Dayjs } from "dayjs";
import { useTranslation } from "react-i18next";
import { useAppearance } from "../../../app/providers/AppearanceContext";
import type { Appointment } from "../../appointments/types";
import dayjs, {
  appointmentOverlapsRange,
  expandRecurringAppointmentsInRange,
  formatViewTitle,
  getRangeForView,
  sortByStartDate,
  type CalendarView,
} from "../../../lib/date";
import {
  compactListItemStyle,
  eventDotTagStyle,
  surfaceCardStyle,
} from "../../../theme/layout";

interface UpcomingPanelProps {
  appointments: Appointment[];
  focusedDate: Dayjs;
  currentView: CalendarView;
  onEdit: (appointment: Appointment) => void;
  onDelete: (id: string) => void;
}

const UpcomingPanel = ({
  appointments,
  focusedDate,
  currentView,
  onEdit,
  onDelete,
}: UpcomingPanelProps) => {
  const { t } = useTranslation();
  const { mode, visualStyle } = useAppearance();
  const now = dayjs();
  const visibleRange = getRangeForView(currentView, focusedDate);
  const currentRangeSource = expandRecurringAppointmentsInRange(
    appointments,
    visibleRange.start,
    visibleRange.end,
  );
  const upcomingSource = expandRecurringAppointmentsInRange(
    appointments,
    now.startOf("day"),
    now.add(90, "day").endOf("day"),
  );

  const renderTime = (appointment: Appointment): string => {
    if (appointment.allDay) {
      return `${dayjs(appointment.start).format("D MMM")} - ${t("common.allDay")}`;
    }

    return `${dayjs(appointment.start).format("D MMM HH:mm")} - ${dayjs(appointment.end).format("HH:mm")}`;
  };

  const currentRangeAppointments = sortByStartDate(
    currentRangeSource.filter((appointment) =>
      appointmentOverlapsRange(
        appointment,
        visibleRange.start,
        visibleRange.end,
      ),
    ),
  );

  const upcomingAppointments = sortByStartDate(
    upcomingSource.filter((appointment) => dayjs(appointment.end).isAfter(now)),
  ).slice(0, 8);

  return (
    <Card style={surfaceCardStyle(mode, visualStyle)} title={t("panel.title")}>
      <Typography.Text type="secondary">
        {t("panel.activePeriod", {
          period: formatViewTitle(currentView, focusedDate),
        })}
      </Typography.Text>

      <Divider />

      <Typography.Title level={5}>
        {t("panel.inPeriod", { count: currentRangeAppointments.length })}
      </Typography.Title>
      {currentRangeAppointments.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t("panel.emptyPeriod")}
        />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={currentRangeAppointments}
          renderItem={(appointment) => (
            <List.Item
              style={compactListItemStyle}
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
                  onClick={() =>
                    onDelete(appointment.sourceId ?? appointment.id)
                  }
                />,
              ]}
            >
              <List.Item.Meta
                title={
                  <Space>
                    <Tag
                      color={appointment.color}
                      bordered={false}
                      style={eventDotTagStyle}
                    />
                    <Typography.Text strong>
                      {appointment.title}
                    </Typography.Text>
                  </Space>
                }
                description={
                  <Space size={4} wrap>
                    <Typography.Text type="secondary">
                      {renderTime(appointment)}
                    </Typography.Text>
                    {appointment.location ? (
                      <Typography.Text type="secondary">
                        - {appointment.location}
                      </Typography.Text>
                    ) : null}
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      )}

      <Divider />

      <Typography.Title level={5}>{t("panel.upcoming")}</Typography.Title>
      {upcomingAppointments.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t("panel.emptyFuture")}
        />
      ) : (
        <List
          itemLayout="horizontal"
          dataSource={upcomingAppointments}
          renderItem={(appointment) => (
            <List.Item
              style={compactListItemStyle}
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
                    <Tag
                      color={appointment.color}
                      bordered={false}
                      style={eventDotTagStyle}
                    />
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
