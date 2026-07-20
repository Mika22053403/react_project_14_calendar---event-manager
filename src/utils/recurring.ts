import {
  differenceInCalendarDays,
  differenceInCalendarWeeks,
  differenceInCalendarMonths,
  parseISO,
} from "date-fns";

import type { CalendarEvent } from "../types/Event";

export function shouldDisplayEvent(
  event: CalendarEvent,
  currentDate: Date
): boolean {
  const eventDate = parseISO(event.date);

  switch (event.recurring) {
    case "none":
      return (
        eventDate.toDateString() === currentDate.toDateString()
      );

    case "daily":
      return (
        differenceInCalendarDays(currentDate, eventDate) >= 0
      );

    case "weekly":
      return (
        differenceInCalendarWeeks(currentDate, eventDate) >= 0 &&
        currentDate.getDay() === eventDate.getDay()
      );

    case "monthly":
      return (
        differenceInCalendarMonths(currentDate, eventDate) >= 0 &&
        currentDate.getDate() === eventDate.getDate()
      );

    default:
      return false;
  }
}