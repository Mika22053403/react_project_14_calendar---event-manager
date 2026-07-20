import { renderHook, act } from "@testing-library/react";
import { EventProvider, useEvents } from "./EventContext";

describe("Event Context", () => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <EventProvider>{children}</EventProvider>
  );

  beforeEach(() => {
    localStorage.clear();
  });

  test("adds an event", () => {
    const { result } = renderHook(() => useEvents(), {
      wrapper,
    });

    act(() => {
      result.current.addEvent({
        id: "1",
        title: "Meeting",
        description: "",
        date: "2026-01-10",
        startTime: "09:00",
        endTime: "10:00",
        color: "#2563eb",
        recurring: "none",
      });
    });

    expect(result.current.events).toHaveLength(1);
  });

  test("updates an event", () => {
    const { result } = renderHook(() => useEvents(), {
      wrapper,
    });

    act(() => {
      result.current.addEvent({
        id: "1",
        title: "Meeting",
        description: "",
        date: "2026-01-10",
        startTime: "09:00",
        endTime: "10:00",
        color: "#2563eb",
        recurring: "none",
      });

      result.current.updateEvent({
        id: "1",
        title: "Updated Meeting",
        description: "",
        date: "2026-01-10",
        startTime: "09:00",
        endTime: "10:00",
        color: "#2563eb",
        recurring: "none",
      });
    });

    expect(result.current.events[0].title).toBe("Updated Meeting");
  });

  test("deletes an event", () => {
    const { result } = renderHook(() => useEvents(), {
      wrapper,
    });

    act(() => {
      result.current.addEvent({
        id: "1",
        title: "Meeting",
        description: "",
        date: "2026-01-10",
        startTime: "09:00",
        endTime: "10:00",
        color: "#2563eb",
        recurring: "none",
      });

      result.current.deleteEvent("1");
    });

    expect(result.current.events).toHaveLength(0);
  });

  test("moves an event", () => {
    const { result } = renderHook(() => useEvents(), {
      wrapper,
    });

    act(() => {
      result.current.addEvent({
        id: "1",
        title: "Meeting",
        description: "",
        date: "2026-01-10",
        startTime: "09:00",
        endTime: "10:00",
        color: "#2563eb",
        recurring: "none",
      });

      result.current.moveEvent("1", "2026-01-15");
    });

    expect(result.current.events[0].date).toBe("2026-01-15");
  });
});
