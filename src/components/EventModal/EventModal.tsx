import { useEffect, useRef, useState } from "react";

import { v4 as uuid } from "uuid";

import type { CalendarEvent } from "../../types/Event";
import { useEvents } from "../../context/EventContext";

import styles from "./EventModal.module.css";

interface EventModalProps {
  isOpen: boolean;
  selectedDate: string;
  event: CalendarEvent | null;
  onSave: (event: CalendarEvent) => void;
  onClose: () => void;
}

function EventModal({
  isOpen,
  selectedDate,
  event,
  onSave,
  onClose,
}: EventModalProps) {
  const { deleteEvent } = useEvents();

  const inputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [color, setColor] = useState("#2563eb");

  const [recurring, setRecurring] = useState<
    "none" | "daily" | "weekly" | "monthly"
  >("none");

  useEffect(() => {
    if (!isOpen) return;

    if (event) {
      setTitle(event.title);
      setDescription(event.description);
      setStartTime(event.startTime);
      setEndTime(event.endTime);
      setColor(event.color);
      setRecurring(event.recurring);
    } else {
      setTitle("");
      setDescription("");
      setStartTime("");
      setEndTime("");
      setColor("#2563eb");
      setRecurring("none");
    }

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  }, [event, isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  function handleSave() {
    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    if (startTime && endTime && startTime > endTime) {
      alert("End time must be after start time.");
      return;
    }

    onSave({
      id: event?.id ?? uuid(),
      title,
      description,
      date: selectedDate,
      startTime,
      endTime,
      color,
      recurring,
    });

    onClose();
  }

  function handleDelete() {
    if (!event) return;

    const confirmed = window.confirm("Delete this event?");

    if (!confirmed) return;

    deleteEvent(event.id);

    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2>{event ? "Edit Event" : "Add Event"}</h2>

        <input
          ref={inputRef}
          placeholder="Event title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <label>Start Time</label>

        <input
          type="time"
          value={startTime}
          onChange={(e) => setStartTime(e.target.value)}
        />

        <label>End Time</label>

        <input
          type="time"
          value={endTime}
          onChange={(e) => setEndTime(e.target.value)}
        />

        <label>Event Color</label>

        <input
          type="color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />

        <label>Recurring</label>

        <select
          value={recurring}
          onChange={(e) =>
            setRecurring(
              e.target.value as "none" | "daily" | "weekly" | "monthly",
            )
          }
        >
          <option value="none">None</option>

          <option value="daily">Daily</option>

          <option value="weekly">Weekly</option>

          <option value="monthly">Monthly</option>
        </select>

        <div className={styles.actions}>
          <button onClick={handleSave}>Save</button>

          {event && (
            <button className={styles.delete} onClick={handleDelete}>
              Delete
            </button>
          )}

          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default EventModal;
