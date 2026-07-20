import { useState } from "react";
import {
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  startOfWeek,
  addDays,
  format,
} from "date-fns";

import { generateCalendarDays } from "../../utils/calendar";
import { shouldDisplayEvent } from "../../utils/recurring";

import { useEvents } from "../../context/EventContext";
import type { CalendarEvent } from "../../types/Event";

import DayCell from "../DayCell/DayCell";
import EventModal from "../EventModal/EventModal";

import styles from "./Calendar.module.css";

const WEEK_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function Calendar() {
  const { events, addEvent, updateEvent } = useEvents();

  const [currentDate, setCurrentDate] = useState(new Date());

  const [view, setView] = useState<"month" | "week">("month");

  const [selectedDate, setSelectedDate] = useState("");

  const [editingEvent, setEditingEvent] = useState<CalendarEvent | null>(null);

  const [modalOpen, setModalOpen] = useState(false);

  const monthDays = generateCalendarDays(currentDate);

  const weekStart = startOfWeek(currentDate);

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const displayedDays = view === "month" ? monthDays : weekDays;

  function previous() {
    setCurrentDate((prev) =>
      view === "month" ? subMonths(prev, 1) : subWeeks(prev, 1),
    );
  }

  function next() {
    setCurrentDate((prev) =>
      view === "month" ? addMonths(prev, 1) : addWeeks(prev, 1),
    );
  }

  function today() {
    setCurrentDate(new Date());
  }

  function handleDayClick(date: Date) {
    setSelectedDate(format(date, "yyyy-MM-dd"));

    setEditingEvent(null);

    setModalOpen(true);
  }

  function handleEventClick(event: CalendarEvent) {
    setSelectedDate(event.date);

    setEditingEvent(event);

    setModalOpen(true);
  }

  function handleSave(event: CalendarEvent) {
    if (editingEvent) {
      updateEvent(event);
    } else {
      addEvent(event);
    }
  }

  return (
    <>
      <section className={styles.calendar}>
        <header className={styles.header}>
          <div className={styles.navigation}>
            <button onClick={previous}>◀</button>

            <h2>{format(currentDate, "MMMM yyyy")}</h2>

            <button onClick={next}>▶</button>
          </div>

          <div className={styles.actions}>
            <button className={styles.today} onClick={today}>
              Today
            </button>

            <button
              className={view === "month" ? styles.active : ""}
              onClick={() => setView("month")}
            >
              Month
            </button>

            <button
              className={view === "week" ? styles.active : ""}
              onClick={() => setView("week")}
            >
              Week
            </button>
          </div>
        </header>

        <div className={styles.weekdays}>
          {WEEK_LABELS.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className={styles.grid}>
          {displayedDays.map((day) => (
            <DayCell
              key={day.toISOString()}
              date={day}
              currentMonth={currentDate}
              events={events.filter((event) => shouldDisplayEvent(event, day))}
              onDayClick={handleDayClick}
              onEventClick={handleEventClick}
            />
          ))}
        </div>
      </section>

      <EventModal
        isOpen={modalOpen}
        selectedDate={selectedDate}
        event={editingEvent}
        onSave={handleSave}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

export default Calendar;
