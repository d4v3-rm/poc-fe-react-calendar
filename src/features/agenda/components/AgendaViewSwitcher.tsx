import type { CalendarView } from '../../../lib/date';
import type { AgendaViewProps } from '../views/ViewTypes';
import DayView from '../views/DayView';
import WeekView from '../views/WeekView';
import MonthView from '../views/MonthView';
import YearView from '../views/YearView';

interface AgendaViewSwitcherProps {
  view: CalendarView;
  viewProps: AgendaViewProps;
}

const AgendaViewSwitcher = ({ view, viewProps }: AgendaViewSwitcherProps) => {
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
};

export default AgendaViewSwitcher;
