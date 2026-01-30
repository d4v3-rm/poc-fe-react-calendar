import { CalendarOutlined, PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  Empty,
  Flex,
  Row,
  Space,
  Tag,
  Tooltip,
  Typography,
} from "antd";
import { useTranslation } from "react-i18next";
import { useAppearance } from "../../../app/providers/AppearanceContext";
import dayjs, {
  appointmentOverlapsRange,
  expandRecurringAppointmentsInRange,
  sortByStartDate,
} from "../../../lib/date";
import {
  contentFullWidthStyle,
  dayLabelStyle,
  emptyWideSpacingStyle,
  eventDotTagStyle,
  noMarginHeadingStyle,
  sectionTopSpacingStyle,
  softEventButtonStyle,
  surfaceCardStyle,
  weekDayCardStyle,
} from "../../../theme/layout";
import {
  getAppointmentDropPayload,
  setAppointmentDragData,
} from "../utils/dragAndDrop";
import type { AgendaViewProps } from "./ViewTypes";

const WeekView = ({
  focusedDate,
  appointments,
  onCreateAt,
  onEdit,
  onDropAppointment,
}: AgendaViewProps) => {
  const { t } = useTranslation();
  const { mode, visualStyle } = useAppearance();
  const weekStart = focusedDate.startOf("isoWeek");
  const weekEnd = weekStart.add(1, "week");
  const days = Array.from({ length: 7 }, (_, index) =>
    weekStart.add(index, "day"),
  );
  const weekAppointments = expandRecurringAppointmentsInRange(
    appointments,
    weekStart,
    weekEnd,
  );

  return (
    <Card
      style={surfaceCardStyle(mode, visualStyle)}
      title={
        <Space>
          <CalendarOutlined />
          <Typography.Text strong>{t("views.week.title")}</Typography.Text>
        </Space>
      }
    >
      <Row gutter={[10, 10]}>
        {days.map((day) => {
          const dayStart = day.startOf("day");
          const dayEnd = dayStart.add(1, "day");

          const dayAppointments = sortByStartDate(
            weekAppointments.filter((appointment) =>
              appointmentOverlapsRange(appointment, dayStart, dayEnd),
            ),
          );

          return (
            <Col key={day.toISOString()} flex="1 1 0px">
              <Card
                size="small"
                style={weekDayCardStyle(mode, visualStyle)}
                onDragOver={(event) => {
                  event.preventDefault();
                }}
                onDrop={(event) => {
                  const payload = getAppointmentDropPayload(event);
                  if (!payload) {
                    return;
                  }

                  onDropAppointment(payload, dayStart);
                }}
              >
                <Flex justify="space-between" align="flex-start" gap={8}>
                  <Flex vertical gap={0}>
                    <Typography.Text type="secondary" style={dayLabelStyle}>
                      {day.format("ddd")}
                    </Typography.Text>
                    <Typography.Title level={5} style={noMarginHeadingStyle}>
                      {day.format("D")}
                    </Typography.Title>
                  </Flex>
                  <Tooltip title={t("common.newAppointment")}>
                    <Button
                      aria-label={t("common.newAppointment")}
                      type="text"
                      icon={<PlusOutlined />}
                      onClick={() =>
                        onCreateAt(
                          day.hour(9).minute(0),
                          day.hour(10).minute(0),
                        )
                      }
                    />
                  </Tooltip>
                </Flex>

                {dayAppointments.length === 0 ? (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={t("views.week.empty")}
                    style={emptyWideSpacingStyle}
                  />
                ) : (
                  <Flex vertical gap={8} style={sectionTopSpacingStyle}>
                    {dayAppointments.map((appointment) => {
                      const timeLabel = appointment.allDay
                        ? t("common.allDay")
                        : `${dayjs(appointment.start).format("HH:mm")} - ${dayjs(appointment.end).format("HH:mm")}`;

                      return (
                        <Button
                          key={appointment.id}
                          type="text"
                          block
                          draggable
                          onDragStart={(event) =>
                            setAppointmentDragData(event, appointment)
                          }
                          onClick={() => onEdit(appointment)}
                          style={softEventButtonStyle(mode, visualStyle)}
                        >
                          <Flex gap={8} align="flex-start">
                            <Tag
                              color={appointment.color}
                              bordered={false}
                              style={eventDotTagStyle}
                            />
                            <Flex
                              vertical
                              gap={0}
                              style={contentFullWidthStyle}
                            >
                              <Typography.Text strong>
                                {appointment.title}
                              </Typography.Text>
                              <Typography.Text type="secondary">
                                {timeLabel}
                              </Typography.Text>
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
