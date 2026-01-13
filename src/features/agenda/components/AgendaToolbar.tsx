import {
  LeftOutlined,
  PlusOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { Button, Card, DatePicker, Flex, Segmented, Space, Typography } from 'antd';
import type { Dayjs } from 'dayjs';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useAppearance } from '../../../app/providers/AppearanceContext';
import { formatViewTitle, type CalendarView } from '../../../lib/date';
import { surfaceCardStyle, toolbarTitleStyle } from '../../../theme/layout';
import AgendaPreferencesModal from './AgendaPreferencesModal';

interface AgendaToolbarProps {
  view: CalendarView;
  focusedDate: Dayjs;
  onViewChange: (view: CalendarView) => void;
  onPrevious: () => void;
  onNext: () => void;
  onToday: () => void;
  onFocusDate: (date: Dayjs) => void;
  onCreate: () => void;
}

const AgendaToolbar = ({
  view,
  focusedDate,
  onViewChange,
  onPrevious,
  onNext,
  onToday,
  onFocusDate,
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
