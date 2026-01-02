import { LeftOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';
import { Button, Card, DatePicker, Segmented, Space, Typography } from 'antd';
import type { Dayjs } from 'dayjs';
import { formatViewTitle, type CalendarView } from '../lib/date';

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
  return (
    <Card className="toolbar-card">
      <div className="toolbar-row">
        <Space wrap size={8}>
          <Button icon={<LeftOutlined />} onClick={onPrevious} />
          <Button icon={<RightOutlined />} onClick={onNext} />
          <Button onClick={onToday}>Oggi</Button>
          <DatePicker allowClear={false} value={focusedDate} onChange={(date) => date && onFocusDate(date)} />
        </Space>

        <Typography.Title level={4} className="toolbar-title">
          {formatViewTitle(view, focusedDate)}
        </Typography.Title>

        <Space wrap size={8}>
          <Segmented
            value={view}
            options={[
              { label: 'Giorno', value: 'day' },
              { label: 'Settimana', value: 'week' },
              { label: 'Mese', value: 'month' },
              { label: 'Anno', value: 'year' },
            ]}
            onChange={(value) => onViewChange(value as CalendarView)}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={onCreate}>
            Nuovo impegno
          </Button>
        </Space>
      </div>
    </Card>
  );
};

export default AgendaToolbar;
