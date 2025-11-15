import type { CalendarCell } from "./types";

export function getMonthName(date: Date): string {
  return date.toLocaleString("en-IN", { month: "long" });
}

export function getYear(date: Date): number {
  return date.getFullYear();
}

export function getWeekdayLabels(): string[] {
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function getMonthGrid(selectedDate: Date): CalendarCell[] {
  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const daysInMonth = lastDay.getDate();
  const startWeekday = firstDay.getDay();

  const cells: CalendarCell[] = [];

  for (let i = 0; i < startWeekday; i++) {
    const date = new Date(year, month, -(startWeekday - 1 - i));
    cells.push({
      date,
      isCurrentMonth: false,
      isSelected: false,
    });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    cells.push({
      date,
      isCurrentMonth: true,
      isSelected: isSameDay(date, selectedDate),
    });
  }

  while (cells.length < 42) {
    const last = cells[cells.length - 1].date;
    const next = new Date(last);
    next.setDate(last.getDate() + 1);

    cells.push({
      date: next,
      isCurrentMonth: false,
      isSelected: false,
    });
  }

  return cells;
}

export function dateYMD(year: number, month1Based: number, day: number): Date {
  return new Date(year, month1Based - 1, day);
}
