
interface Props {
  month: string;
  year: number;
}

export default function CalendarHeader({ month, year }: Props) {
  return (
    <div className="calendar-header">
      <h2 className="calendar-title">
        {month} {year}
      </h2>
    </div>
  );
}
