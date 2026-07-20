export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  date: string;

  startTime: string;
  endTime: string;

  color: string;

  recurring: "none" | "daily" | "weekly" | "monthly";
}