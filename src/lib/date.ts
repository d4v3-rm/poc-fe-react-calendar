import dayjs, { type Dayjs } from 'dayjs';
import isoWeek from 'dayjs/plugin/isoWeek';
import localeData from 'dayjs/plugin/localeData';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import 'dayjs/locale/en';
import 'dayjs/locale/it';

dayjs.extend(isoWeek);
dayjs.extend(localeData);
dayjs.extend(localizedFormat);

export type SupportedLanguage = 'it' | 'en';

export const normalizeLocale = (language: string | undefined): SupportedLanguage => {
  if (language?.toLowerCase().startsWith('en')) {
    return 'en';
  }

  return 'it';
};

export const setDayjsLocale = (language: string | undefined): void => {
  dayjs.locale(normalizeLocale(language));
};

setDayjsLocale('it');

export type CalendarView = 'day' | 'week' | 'month' | 'year';

export interface ViewRange {
  start: Dayjs;
  end: Dayjs;
}

export const getRangeForView = (view: CalendarView, anchor: Dayjs): ViewRange => {
  switch (view) {
    case 'day':
      return {
        start: anchor.startOf('day'),
        end: anchor.startOf('day').add(1, 'day'),
      };
    case 'week':
      return {
        start: anchor.startOf('isoWeek'),
        end: anchor.startOf('isoWeek').add(1, 'week'),
      };
    case 'month':
      return {
        start: anchor.startOf('month'),
        end: anchor.startOf('month').add(1, 'month'),
      };
    case 'year':
      return {
        start: anchor.startOf('year'),
        end: anchor.startOf('year').add(1, 'year'),
      };
    default:
      return {
        start: anchor.startOf('day'),
        end: anchor.startOf('day').add(1, 'day'),
      };
  }
};

export const formatViewTitle = (view: CalendarView, anchor: Dayjs): string => {
  switch (view) {
    case 'day':
      return anchor.format('dddd D MMMM YYYY');
    case 'week': {
      const start = anchor.startOf('isoWeek');
      const end = start.add(6, 'day');
      if (start.month() === end.month()) {
        return `${start.format('D')} - ${end.format('D MMMM YYYY')}`;
      }
      if (start.year() === end.year()) {
        return `${start.format('D MMM')} - ${end.format('D MMM YYYY')}`;
      }
      return `${start.format('D MMM YYYY')} - ${end.format('D MMM YYYY')}`;
    }
    case 'month':
      return anchor.format('MMMM YYYY');
    case 'year':
      return anchor.format('YYYY');
    default:
      return anchor.format('LL');
  }
};

export const appointmentOverlapsRange = (
  appointment: { start: string; end: string },
  start: Dayjs,
  end: Dayjs,
): boolean => {
  const appointmentStart = dayjs(appointment.start);
  const appointmentEnd = dayjs(appointment.end);

  return appointmentEnd.isAfter(start) && appointmentStart.isBefore(end);
};

export const sortByStartDate = <T extends { start: string }>(appointments: T[]): T[] => {
  return [...appointments].sort((a, b) => dayjs(a.start).valueOf() - dayjs(b.start).valueOf());
};

export const shiftDateByView = (
  currentDateIso: string,
  view: CalendarView,
  direction: -1 | 1,
): string => {
  const baseDate = dayjs(currentDateIso);

  switch (view) {
    case 'day':
      return baseDate.add(direction, 'day').toISOString();
    case 'week':
      return baseDate.add(direction, 'week').toISOString();
    case 'month':
      return baseDate.add(direction, 'month').toISOString();
    case 'year':
      return baseDate.add(direction, 'year').toISOString();
    default:
      return baseDate.toISOString();
  }
};

export const toDateTimeInputValue = (isoDate: string): string => {
  return dayjs(isoDate).format('YYYY-MM-DDTHH:mm');
};

export const toDateInputValue = (isoDate: string): string => {
  return dayjs(isoDate).format('YYYY-MM-DD');
};

export const buildIsoFromInput = (value: string, allDay: boolean, isEnd: boolean): string => {
  const parsed = dayjs(value);

  if (allDay) {
    return (isEnd ? parsed.endOf('day') : parsed.startOf('day')).toISOString();
  }

  return parsed.toISOString();
};

export default dayjs;
