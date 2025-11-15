

import type { CalendarProps } from "./types";
import { getMonthName, getYear, getWeekdayLabels, getMonthGrid } from "./calendar-utils";
import CalendarHeader from "./calendar-header";
import CalendarWeekdays from "./calendar-weekdays";
import CalendarGrid from "./calendar-grid";

import "./calendar.css";

export default function Calendar({ date }: CalendarProps) {
  const month = getMonthName(date);
  const year = getYear(date);
  const weekdays = getWeekdayLabels();
  const cells = getMonthGrid(date);

  return (
    <div className="calendar">
      <CalendarHeader month={month} year={year} />
      <CalendarWeekdays weekdays={weekdays} />
      <CalendarGrid cells={cells} />
    </div>
  );
}
