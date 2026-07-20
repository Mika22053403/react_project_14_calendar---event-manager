import { format, isSameDay, isSameMonth } from "date-fns";

import type { CalendarEvent } from "../../types/Event";
import { useEvents } from "../../context/EventContext";

import EventCard from "../EventCard/EventCard";

import styles from "./DayCell.module.css";

interface DayCellProps {
  date: Date;
  currentMonth: Date;
  events: CalendarEvent[];
  onDayClick: (date: Date) => void;
  onEventClick: (event: CalendarEvent) => void;
}

function DayCell({
  date,
  currentMonth,
  events,
  onDayClick,
  onEventClick,
}: DayCellProps) {
  const { moveEvent } = useEvents();

  const isToday = isSameDay(date, new Date());

  const isCurrentMonth = isSameMonth(date, currentMonth);

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();

    const eventId = e.dataTransfer.getData("eventId");

    if (!eventId) return;

    moveEvent(eventId, format(date, "yyyy-MM-dd"));
  }

  return (
    <div
      className={`${styles.dayCell}
      ${isToday ? styles.today : ""}
      ${!isCurrentMonth ? styles.outside : ""}`}
      onClick={() => onDayClick(date)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onDayClick(date);
        }
      }}
    >
      <div className={styles.header}>
        <span className={styles.date}>{format(date, "d")}</span>
      </div>

      <div className={styles.events}>
        {events.length === 0 ? (
          <span className={styles.empty}>No events</span>
        ) : (
          events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onClick={() => onEventClick(event)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default DayCell;
