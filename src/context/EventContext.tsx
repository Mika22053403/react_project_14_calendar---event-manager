import { createContext, useContext } from "react";
import type { ReactNode } from "react";

import type { CalendarEvent } from "../types/Event";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface EventContextType {
  events: CalendarEvent[];
  addEvent: (event: CalendarEvent) => void;
  updateEvent: (event: CalendarEvent) => void;
  deleteEvent: (id: string) => void;
  moveEvent: (id: string, newDate: string) => void;
}

const EventContext = createContext<EventContextType | null>(null);

interface EventProviderProps {
  children: ReactNode;
}

export function EventProvider({ children }: EventProviderProps) {
  const moveEvent = (id: string, newDate: string) => {
    setEvents((prev) =>
      prev.map((event) =>
        event.id === id
          ? {
              ...event,
              date: newDate,
            }
          : event,
      ),
    );
  };
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>("events", []);

  const addEvent = (event: CalendarEvent) => {
    setEvents((prev) => [...prev, event]);
  };

  const updateEvent = (updated: CalendarEvent) => {
    setEvents((prev) =>
      prev.map((event) => (event.id === updated.id ? updated : event)),
    );
  };

  const deleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((event) => event.id !== id));
  };

  return (
    <EventContext.Provider
      value={{
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        moveEvent,
      }}
    >
      {children}
    </EventContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventContext);

  if (!context) {
    throw new Error("useEvents must be used within an EventProvider");
  }

  return context;
}
