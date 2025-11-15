import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Calendar from "../calendar";

describe("Calendar Component", () => {
  const testDate = new Date(2023, 2, 15); // March 15, 2023

  const setup = () => render(<Calendar date={testDate} />);

  test("renders correct month and year", () => {
    setup();
    expect(screen.getByText("March 2023")).toBeInTheDocument();
  });

  test("renders weekday labels", () => {
    setup();
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((day) => {
      expect(screen.getByText(day)).toBeInTheDocument();
    });
  });

  test("renders 42 day cells (6 rows × 7 columns)", () => {
    setup();
    const cells = screen.getAllByRole("gridcell");
    expect(cells.length).toBe(42);
  });

  test("renders correct day numbers for the month", () => {
    setup();
    expect(screen.getAllByText("1").length).toBeGreaterThan(0);
    expect(screen.getByText("31")).toBeInTheDocument();
  });

  test("highlights the selected date", () => {
    setup();
    const selected = screen.getByText("15");
    expect(selected).toHaveClass("calendar-day-selected");
  });
});
