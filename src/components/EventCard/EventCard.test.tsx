import { describe, test, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import EventCard from "./EventCard";

describe("EventCard", () => {
  const event = {
    id: "1",
    title: "Meeting",
    description: "",
    date: "2026-01-10",
    startTime: "09:00",
    endTime: "10:00",
    color: "#2563eb",
    recurring: "none" as const,
  };

  test("renders event title", () => {
    render(<EventCard event={event} onClick={() => {}} />);

    expect(screen.getByText("Meeting")).toBeInTheDocument();
  });

  test("calls onClick when clicked", async () => {
    const user = userEvent.setup();

    const handleClick = vi.fn();

    render(<EventCard event={event} onClick={handleClick} />);

    await user.click(screen.getByText("Meeting"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
