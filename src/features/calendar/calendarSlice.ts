import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import dayjs from '../../lib/date';
import { shiftDateByView, type CalendarView } from '../../lib/date';

interface CalendarState {
  currentView: CalendarView;
  focusedDate: string;
}

const initialState: CalendarState = {
  currentView: 'week',
  focusedDate: dayjs().startOf('day').toISOString(),
};

const calendarSlice = createSlice({
  name: 'calendar',
  initialState,
  reducers: {
    setView: (state, action: PayloadAction<CalendarView>) => {
      state.currentView = action.payload;
    },
    setFocusedDate: (state, action: PayloadAction<string>) => {
      state.focusedDate = action.payload;
    },
    goToToday: (state) => {
      state.focusedDate = dayjs().startOf('day').toISOString();
    },
    goToPrevious: (state) => {
      state.focusedDate = shiftDateByView(state.focusedDate, state.currentView, -1);
    },
    goToNext: (state) => {
      state.focusedDate = shiftDateByView(state.focusedDate, state.currentView, 1);
    },
  },
});

export const { setView, setFocusedDate, goToToday, goToPrevious, goToNext } = calendarSlice.actions;
export default calendarSlice.reducer;
