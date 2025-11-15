
import type { CalendarCell } from "./types";

interface Props {
  cell: CalendarCell;
}

export default function CalendarDayCell({ cell }: Props) {
  const { date, isCurrentMonth, isSelected } = cell;

  const wrapperClass = [
    "calendar-cell",
    !isCurrentMonth && "calendar-cell-other",
  ]
    .filter(Boolean)
    .join(" ");

  const dayClass = [
    "calendar-day",
    isSelected && "calendar-day-selected",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperClass}
      role="gridcell"
      aria-selected={isSelected}>
      <div className={dayClass}>{date.getDate()}</div>
    </div>
  );
}
