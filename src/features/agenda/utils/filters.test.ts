import { filterAppointments } from './filters';
import type { Appointment } from '../../appointments/types';

const appointments: Appointment[] = [
  {
    id: 'a-1',
    title: 'Roadmap workshop',
    description: 'Planning 2026 initiatives',
    location: 'Room A',
    start: '2026-02-11T09:00:00.000Z',
    end: '2026-02-11T10:00:00.000Z',
    allDay: false,
    color: '#e6a326',
    recurrence: { frequency: 'none', interval: 1, until: null },
  },
  {
    id: 'a-2',
    title: 'Daily stand-up',
    description: 'Engineering sync',
    location: 'Teams',
    start: '2026-02-10T09:30:00.000Z',
    end: '2026-02-10T10:00:00.000Z',
    allDay: false,
    color: '#3f82ff',
    recurrence: { frequency: 'daily', interval: 1, until: null },
  },
];

describe('filterAppointments', () => {
  it('filters by search query over title/description/location', () => {
    const filtered = filterAppointments(appointments, { search: 'engineering', color: 'all' });
    expect(filtered.map((appointment) => appointment.id)).toEqual(['a-2']);
  });

  it('filters by color', () => {
    const filtered = filterAppointments(appointments, { search: '', color: '#e6a326' });
    expect(filtered.map((appointment) => appointment.id)).toEqual(['a-1']);
  });

  it('combines search and color filters', () => {
    const filtered = filterAppointments(appointments, { search: 'daily', color: '#3f82ff' });
    expect(filtered.map((appointment) => appointment.id)).toEqual(['a-2']);
  });
});
