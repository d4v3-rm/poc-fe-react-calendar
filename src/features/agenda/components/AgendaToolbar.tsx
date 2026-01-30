import {
  AppstoreOutlined,
  BarsOutlined,
  BgColorsOutlined,
  CalendarOutlined,
  ClearOutlined,
  FundOutlined,
  LeftOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import {
  Badge,
  Button,
  Card,
  DatePicker,
  Flex,
  Input,
  Segmented,
  Select,
  Space,
  Tooltip,
  Typography,
} from "antd";
import type { Dayjs } from "dayjs";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useAppearance } from "../../../app/providers/AppearanceContext";
import { formatViewTitle, type CalendarView } from "../../../lib/date";
import { appointmentColorPresets } from "../../../theme/colors";
import {
  toolbarFilterSelectStyle,
  toolbarCardStyle,
  toolbarSearchInputStyle,
  toolbarTitleStyle,
} from "../../../theme/layout";
import AgendaPreferencesModal from "./AgendaPreferencesModal";
import type { AppointmentColorFilter } from "../utils/filters";

interface AgendaToolbarProps {
  view: CalendarView;
  focusedDate: Dayjs;
  searchQuery: string;
  colorFilter: AppointmentColorFilter;
  onViewChange: (view: CalendarView) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onFocusDate: (date: Dayjs) => void;
  onSearchQueryChange: (query: string) => void;
  onColorFilterChange: (color: AppointmentColorFilter) => void;
  onClearFilters: () => void;
  onCreate: () => void;
}

const AgendaToolbar = ({
  view,
  focusedDate,
  searchQuery,
  colorFilter,
  onViewChange,
  onPrevious,
  onNext,
  onToday,
  onFocusDate,
  onSearchQueryChange,
  onColorFilterChange,
  onClearFilters,
  onCreate,
}: AgendaToolbarProps) => {
  const { t } = useTranslation();
  const { mode, visualStyle } = useAppearance();

  const viewOptions = useMemo(
    () => [
      {
        label: (
          <Tooltip title={t("common.day")}>
            <CalendarOutlined />
          </Tooltip>
        ),
        value: "day",
      },
      {
        label: (
          <Tooltip title={t("common.week")}>
            <BarsOutlined />
          </Tooltip>
        ),
        value: "week",
      },
      {
        label: (
          <Tooltip title={t("common.month")}>
            <AppstoreOutlined />
          </Tooltip>
        ),
        value: "month",
      },
      {
        label: (
          <Tooltip title={t("common.year")}>
            <FundOutlined />
          </Tooltip>
        ),
        value: "year",
      },
    ],
    [t],
  );
  const colorOptions = useMemo(
    () => [
      {
        value: "all",
        label: t("common.allColors"),
      },
      ...appointmentColorPresets.map((preset) => ({
        value: preset.value,
        label: (
          <Space>
            <Badge color={preset.value} />
            <Typography.Text>{t(`form.colors.${preset.key}`)}</Typography.Text>
          </Space>
        ),
      })),
    ],
    [t],
  );
  const hasActiveFilters =
    searchQuery.trim().length > 0 || colorFilter !== "all";

  return (
    <Card style={toolbarCardStyle(mode, visualStyle)}>
      <Flex wrap align="center" justify="space-between" gap={12}>
        <Space wrap size={10}>
          <AgendaPreferencesModal />
          <Tooltip title={t("common.previous")}>
            <Button
              aria-label={t("common.previous")}
              icon={<LeftOutlined />}
              onClick={onPrevious}
            />
          </Tooltip>
          <Tooltip title={t("common.next")}>
            <Button
              aria-label={t("common.next")}
              icon={<RightOutlined />}
              onClick={onNext}
            />
          </Tooltip>
          <Tooltip title={t("common.today")}>
            <Button
              aria-label={t("common.today")}
              icon={<CalendarOutlined />}
              onClick={onToday}
            />
          </Tooltip>
          <DatePicker
            allowClear={false}
            value={focusedDate}
            onChange={(date) => date && onFocusDate(date)}
          />
        </Space>

        <Typography.Title
          level={4}
          style={toolbarTitleStyle(mode, visualStyle)}
        >
          {formatViewTitle(view, focusedDate)}
        </Typography.Title>

        <Space wrap size={8}>
          <Input
            allowClear
            value={searchQuery}
            prefix={<SearchOutlined />}
            placeholder={t("common.searchAppointments")}
            style={toolbarSearchInputStyle}
            onChange={(event) => onSearchQueryChange(event.target.value)}
          />
          <Select
            aria-label={t("form.fields.color")}
            value={colorFilter}
            suffixIcon={<BgColorsOutlined />}
            options={colorOptions}
            style={toolbarFilterSelectStyle}
            onChange={(value) =>
              onColorFilterChange(value as AppointmentColorFilter)
            }
          />
          <Tooltip title={t("common.clearFilters")}>
            <Button
              aria-label={t("common.clearFilters")}
              icon={<ClearOutlined />}
              disabled={!hasActiveFilters}
              onClick={onClearFilters}
            />
          </Tooltip>
          <Segmented
            value={view}
            options={viewOptions}
            onChange={(value) => onViewChange(value as CalendarView)}
          />

          <Tooltip title={t("common.newAppointment")}>
            <Button
              aria-label={t("common.newAppointment")}
              type="primary"
              icon={<PlusOutlined />}
              onClick={onCreate}
            />
          </Tooltip>
        </Space>
      </Flex>
    </Card>
  );
};

export default AgendaToolbar;
