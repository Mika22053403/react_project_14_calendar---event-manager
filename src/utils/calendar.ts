import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
} from "date-fns";

export function generateCalendarDays(month: Date): Date[] {
  const monthStart = startOfMonth(month);
  const monthEnd = endOfMonth(month);

  const startDate = startOfWeek(monthStart, {
    weekStartsOn: 0,
  });

  const endDate = endOfWeek(monthEnd, {
    weekStartsOn: 0,
  });

  const days: Date[] = [];

  let current = startDate;

  while (current <= endDate) {
    days.push(current);
    current = addDays(current, 1);
  }

  // Always return 42 cells (6 weeks)
  while (days.length < 42) {
    days.push(current);
    current = addDays(current, 1);
  }

  return days;
}