import { shouldDisplayEvent } from "./recurring";

describe("Recurring Events", () => {
  test("daily recurring", () => {
    expect(
      shouldDisplayEvent(
        {
          id: "1",
          title: "",
          description: "",
          date: "2026-01-01",
          startTime: "",
          endTime: "",
          color: "#000",
          recurring: "daily",
        },
        new Date("2026-01-10")
      )
    ).toBe(true);
  });

  test("monthly recurring", () => {
    expect(
      shouldDisplayEvent(
        {
          id: "1",
          title: "",
          description: "",
          date: "2026-01-05",
          startTime: "",
          endTime: "",
          color: "#000",
          recurring: "monthly",
        },
        new Date("2026-02-05")
      )
    ).toBe(true);
  });
});