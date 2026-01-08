import { GlobalOutlined, LeftOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Card, DatePicker, Flex, Segmented, Space, Typography } from 'antd';
import type { Dayjs } from 'dayjs';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { formatViewTitle, normalizeLocale, type CalendarView } from '../../../lib/date';
import { surfaceCardStyle } from '../../../theme/layout';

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
  const { t, i18n } = useTranslation();

  const viewOptions = useMemo(
    () => [
      { label: t('common.day'), value: 'day' },
      { label: t('common.week'), value: 'week' },
      { label: t('common.month'), value: 'month' },
      { label: t('common.year'), value: 'year' },
    ],
    [t],
  );

  const language = normalizeLocale(i18n.resolvedLanguage ?? i18n.language);

  return (
    <Card style={surfaceCardStyle}>
      <Flex wrap align="center" justify="space-between" gap={12}>
        <Space wrap size={8}>
          <Button icon={<LeftOutlined />} onClick={onPrevious} />
          <Button icon={<RightOutlined />} onClick={onNext} />
          <Button onClick={onToday}>{t('common.today')}</Button>
          <DatePicker allowClear={false} value={focusedDate} onChange={(date) => date && onFocusDate(date)} />
        </Space>

        <Typography.Title level={4} style={{ margin: 0, color: '#193158' }}>
          {formatViewTitle(view, focusedDate)}
        </Typography.Title>

        <Space wrap size={8}>
          <Segmented
            value={view}
            options={viewOptions}
            onChange={(value) => onViewChange(value as CalendarView)}
          />
          <Space size={6}>
            <GlobalOutlined />
            <Typography.Text type="secondary">{t('common.language')}</Typography.Text>
            <Segmented
              size="small"
              value={language}
              options={[
                { label: t('language.it'), value: 'it' },
                { label: t('language.en'), value: 'en' },
              ]}
              onChange={(value) => {
                void i18n.changeLanguage(value as string);
              }}
            />
          </Space>
          <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
            {t('common.newAppointment')}
          </Button>
        </Space>
      </Flex>
    </Card>
  );
};

export default AgendaToolbar;
