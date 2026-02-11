import { CalendarOutlined, EyeOutlined, PlusOutlined } from "@ant-design/icons";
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
  compactMutedTextStyle,
  contentFullWidthStyle,
  emptyCompactSpacingStyle,
  eventDotTagStyle,
  sectionTopSpacingStyle,
  softEventButtonStyle,
  surfaceCardStyle,
  yearMonthCardStyle,
} from "../../../theme/layout";
import {
  getAppointmentDropPayload,
  setAppointmentDragData,
} from "../utils/dragAndDrop";
import type { AgendaViewProps } from "./ViewTypes";

const YearView = ({
  focusedDate,
  appointments,
  onCreateAt,
  onEdit,
  onFocusDate,
  onDropAppointment,
}: AgendaViewProps) => {
  const { t } = useTranslation();
  const { mode, visualStyle } = useAppearance();
  const yearStart = focusedDate.startOf("year");
  const yearEnd = yearStart.add(1, "year");
  const months = Array.from({ length: 12 }, (_, index) =>
    yearStart.add(index, "month"),
  );
  const yearAppointments = expandRecurringAppointmentsInRange(
    appointments,
    yearStart,
    yearEnd,
  );

  return (
    <Card
      style={surfaceCardStyle(mode, visualStyle)}
      title={
        <Space>
          <CalendarOutlined />
          <Typography.Text strong>{t("views.year.title")}</Typography.Text>
        </Space>
      }
    >
      <Row gutter={[12, 12]}>
        {months.map((monthDate) => {
          const monthStart = monthDate.startOf("month");
          const monthEnd = monthStart.add(1, "month");
          const monthAppointments = sortByStartDate(
            yearAppointments.filter((appointment) =>
              appointmentOverlapsRange(appointment, monthStart, monthEnd),
            ),
          );

          return (
            <Col xs={24} sm={12} xl={8} key={monthDate.toISOString()}>
              <Card
                size="small"
                style={yearMonthCardStyle(mode, visualStyle)}
                onDragOver={(event) => {
                  event.preventDefault();
                }}
                onDrop={(event) => {
                  const payload = getAppointmentDropPayload(event);
                  if (!payload) {
                    return;
                  }

                  onDropAppointment(payload, monthStart);
                }}
                title={monthDate.format("MMMM")}
                extra={
                  <Space size={4}>
                    <Tooltip title={t("common.open")}>
                      <Button
                        aria-label={t("common.open")}
                        type="text"
                        size="small"
                        icon={<EyeOutlined />}
                        onClick={() => onFocusDate(monthDate, "month")}
                      />
                    </Tooltip>
                    <Tooltip title={t("common.newAppointment")}>
                      <Button
                        aria-label={t("common.newAppointment")}
                        type="text"
                        size="small"
                        icon={<PlusOutlined />}
                        onClick={() =>
                          onCreateAt(
                            monthDate.startOf("month").hour(9),
                            monthDate.startOf("month").hour(10),
                          )
                        }
                      />
                    </Tooltip>
                  </Space>
                }
              >
                <Typography.Text type="secondary">
                  {t("views.year.eventsCount", {
                    count: monthAppointments.length,
                  })}
                </Typography.Text>

                {monthAppointments.length === 0 ? (
                  <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description={t("views.year.empty")}
                    style={emptyCompactSpacingStyle}
                  />
                ) : (
                  <Flex vertical gap={6} style={sectionTopSpacingStyle}>
                    {monthAppointments.slice(0, 3).map((appointment) => (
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
                          <Flex vertical gap={0} style={contentFullWidthStyle}>
                            <Typography.Text strong>
                              {appointment.title}
                            </Typography.Text>
                            <Typography.Text type="secondary">
                              {appointment.allDay
                                ? dayjs(appointment.start).format("D MMM")
                                : dayjs(appointment.start).format(
                                    "D MMM HH:mm",
                                  )}
                            </Typography.Text>
                          </Flex>
                        </Flex>
                      </Button>
                    ))}

                    {monthAppointments.length > 3 ? (
                      <Typography.Text
                        type="secondary"
                        style={compactMutedTextStyle}
                      >
                        {t("views.year.more", {
                          count: monthAppointments.length - 3,
                        })}
                      </Typography.Text>
                    ) : null}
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

export default YearView;
