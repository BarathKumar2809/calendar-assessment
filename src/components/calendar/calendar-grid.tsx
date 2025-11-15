
import type { CalendarCell } from "./types";
import CalendarDayCell from "./calendar-daycell";

interface Props {
  cells: CalendarCell[];
}

export default function CalendarGrid({ cells }: Props) {
  return (
    <div className="calendar-grid">
      {cells.map((cell) => (
        <CalendarDayCell key={cell.date.toISOString()} cell={cell} />
      ))}
    </div>
  );
}
