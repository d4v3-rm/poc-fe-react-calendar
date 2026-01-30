import { PlusOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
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
  compactMutedTextStyle,
  dayLabelStyle,
  eventDotTagStyle,
  monthGridDayCardStyle,
  softEventButtonStyle,
  surfaceCardStyle,
} from "../../../theme/layout";
import {
  getAppointmentDropPayload,
  setAppointmentDragData,
} from "../utils/dragAndDrop";
import type { AgendaViewProps } from "./ViewTypes";

const MonthView = ({
  focusedDate,
  appointments,
  onCreateAt,
  onEdit,
  onFocusDate,
  onDropAppointment,
}: AgendaViewProps) => {
  const { t } = useTranslation();
  const { mode, visualStyle } = useAppearance();
  const monthStart = focusedDate.startOf("month");
  const gridStart = monthStart.startOf("isoWeek");
  const gridDays = Array.from({ length: 42 }, (_, index) =>
    gridStart.add(index, "day"),
  );
  const gridEnd = gridStart.add(42, "day");
  const weekLabels = Array.from({ length: 7 }, (_, index) =>
    gridStart.add(index, "day").format("ddd"),
  );
  const gridAppointments = expandRecurringAppointmentsInRange(
    appointments,
    gridStart,
    gridEnd,
  );

  return (
    <Card
      style={surfaceCardStyle(mode, visualStyle)}
      title={
        <Space>
          <Typography.Text strong>{t("views.month.title")}</Typography.Text>
        </Space>
      }
    >
      <Flex vertical gap={8}>
        <Row gutter={[8, 8]}>
          {weekLabels.map((label, index) => (
            <Col key={`${label}-${index}`} flex="1 0 14%">
              <Typography.Text type="secondary" style={dayLabelStyle}>
                {label}
              </Typography.Text>
            </Col>
          ))}
        </Row>

        <Row gutter={[8, 8]}>
          {gridDays.map((day) => {
            const dayStart = day.startOf("day");
            const dayEnd = dayStart.add(1, "day");
            const dayAppointments = sortByStartDate(
              gridAppointments.filter((appointment) =>
                appointmentOverlapsRange(appointment, dayStart, dayEnd),
              ),
            );
            const isOutsideMonth = day.month() !== focusedDate.month();

            return (
              <Col key={day.toISOString()} flex="1 0 14%">
                <Card
                  size="small"
                  style={monthGridDayCardStyle(
                    mode,
                    visualStyle,
                    isOutsideMonth,
                  )}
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
                  <Flex justify="space-between" align="center" gap={4}>
                    <Button
                      type="text"
                      size="small"
                      onClick={() => onFocusDate(day, "day")}
                    >
                      {day.format("D")}
                    </Button>
                    <Tooltip title={t("common.newAppointment")}>
                      <Button
                        aria-label={t("common.newAppointment")}
                        type="text"
                        size="small"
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

                  <Flex vertical gap={4}>
                    {dayAppointments.slice(0, 3).map((appointment) => {
                      const hourLabel = appointment.allDay
                        ? t("views.month.allDayShort")
                        : dayjs(appointment.start).format("HH:mm");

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
                          style={softEventButtonStyle(mode, visualStyle, {
                            paddingBlock: 4,
                            paddingInline: 6,
                            borderRadius: 8,
                          })}
                        >
                          <Space size={6}>
                            <Tag
                              color={appointment.color}
                              bordered={false}
                              style={eventDotTagStyle}
                            />
                            <Typography.Text
                              ellipsis={{
                                tooltip: `${hourLabel} ${appointment.title}`,
                              }}
                            >
                              {`${hourLabel} ${appointment.title}`}
                            </Typography.Text>
                          </Space>
                        </Button>
                      );
                    })}

                    {dayAppointments.length > 3 ? (
                      <Typography.Text
                        type="secondary"
                        style={compactMutedTextStyle}
                      >
                        {t("views.month.more", {
                          count: dayAppointments.length - 3,
                        })}
                      </Typography.Text>
                    ) : null}
                  </Flex>
                </Card>
              </Col>
            );
          })}
        </Row>
      </Flex>
    </Card>
  );
};

export default MonthView;
