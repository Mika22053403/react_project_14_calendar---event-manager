import type { CalendarEvent } from "../../types/Event";

import styles from "./EventCard.module.css";

interface EventCardProps {
  event: CalendarEvent;
  onClick: () => void;
}

function EventCard({ event, onClick }: EventCardProps) {
  function getRecurringIcon() {
    switch (event.recurring) {
      case "daily":
        return "🔁";

      case "weekly":
        return "📅";

      case "monthly":
        return "🗓️";

      default:
        return "";
    }
  }

  return (
    <div
      draggable
      className={styles.eventCard}
      style={{
        backgroundColor: event.color,
      }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onDragStart={(e) => {
        e.dataTransfer.setData("eventId", event.id);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      title={`${event.title}
${event.startTime} - ${event.endTime}

${event.description}`}
    >
      <div className={styles.time}>
        {event.startTime}

        {event.endTime && ` - ${event.endTime}`}
      </div>

      <div className={styles.title}>
        {event.title}

        {event.recurring !== "none" && (
          <span className={styles.repeat}>{getRecurringIcon()}</span>
        )}
      </div>
    </div>
  );
}

export default EventCard;
