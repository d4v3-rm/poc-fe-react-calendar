import { Spin } from 'antd';
import { lazy, Suspense } from 'react';
import type { CalendarView } from '../../../lib/date';
import type { AgendaViewProps } from '../views/ViewTypes';

const DayView = lazy(() => import('../views/DayView'));
const WeekView = lazy(() => import('../views/WeekView'));
const MonthView = lazy(() => import('../views/MonthView'));
const YearView = lazy(() => import('../views/YearView'));

interface AgendaViewSwitcherProps {
  view: CalendarView;
  viewProps: AgendaViewProps;
}

const AgendaViewSwitcher = ({ view, viewProps }: AgendaViewSwitcherProps) => {
  const viewComponent = (() => {
    switch (view) {
      case 'day':
        return <DayView {...viewProps} />;
      case 'week':
        return <WeekView {...viewProps} />;
      case 'month':
        return <MonthView {...viewProps} />;
      case 'year':
        return <YearView {...viewProps} />;
      default:
        return <WeekView {...viewProps} />;
    }
  })();

  return <Suspense fallback={<Spin size="large" />}>{viewComponent}</Suspense>;
};

export default AgendaViewSwitcher;
