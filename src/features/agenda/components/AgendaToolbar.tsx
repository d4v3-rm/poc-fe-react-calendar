import {
  ClearOutlined,
  LeftOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { Badge, Button, Card, DatePicker, Flex, Input, Segmented, Select, Space, Typography } from 'antd';
import type { Dayjs } from 'dayjs';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppearance } from '../../../app/providers/AppearanceContext';
import { formatViewTitle, type CalendarView } from '../../../lib/date';
import { appointmentColorPresets } from '../../../theme/colors';
import {
  surfaceCardStyle,
  toolbarFilterSelectStyle,
  toolbarSearchInputStyle,
  toolbarTitleStyle,
} from '../../../theme/layout';
import AgendaPreferencesModal from './AgendaPreferencesModal';
import type { AppointmentColorFilter } from '../utils/filters';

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
  const { mode } = useAppearance();

  const viewOptions = useMemo(
    () => [
      { label: t('common.day'), value: 'day' },
      { label: t('common.week'), value: 'week' },
      { label: t('common.month'), value: 'month' },
      { label: t('common.year'), value: 'year' },
    ],
    [t],
  );
  const colorOptions = useMemo(
    () => [
      {
        value: 'all',
        label: t('common.allColors'),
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
  const hasActiveFilters = searchQuery.trim().length > 0 || colorFilter !== 'all';

  return (
    <Card style={surfaceCardStyle(mode)}>
      <Flex wrap align="center" justify="space-between" gap={12}>
        <Space wrap size={10}>
          <AgendaPreferencesModal />
          <Button icon={<LeftOutlined />} onClick={onPrevious} />
          <Button icon={<RightOutlined />} onClick={onNext} />
          <Button onClick={onToday}>{t('common.today')}</Button>
          <DatePicker allowClear={false} value={focusedDate} onChange={(date) => date && onFocusDate(date)} />
        </Space>

        <Typography.Title level={4} style={toolbarTitleStyle(mode)}>
          {formatViewTitle(view, focusedDate)}
        </Typography.Title>

        <Space wrap size={8}>
          <Input
            allowClear
            value={searchQuery}
            prefix={<SearchOutlined />}
            placeholder={t('common.searchAppointments')}
            style={toolbarSearchInputStyle}
            onChange={(event) => onSearchQueryChange(event.target.value)}
          />
          <Select
            value={colorFilter}
            options={colorOptions}
            style={toolbarFilterSelectStyle}
            onChange={(value) => onColorFilterChange(value as AppointmentColorFilter)}
          />
          <Button icon={<ClearOutlined />} disabled={!hasActiveFilters} onClick={onClearFilters}>
            {t('common.clearFilters')}
          </Button>
          <Segmented
            value={view}
            options={viewOptions}
            onChange={(value) => onViewChange(value as CalendarView)}
          />

          <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
            {t('common.newAppointment')}
          </Button>
        </Space>
      </Flex>
    </Card>
  );
};

export default AgendaToolbar;
