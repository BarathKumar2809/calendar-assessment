
interface Props {
  weekdays: string[];
}

export default function CalendarWeekdays({ weekdays }: Props) {
  return (
    <div className="calendar-weekdays">
      {weekdays.map((day) => (
        <div key={day} className="calendar-weekday">
          {day}
        </div>
      ))}
    </div>
  );
}
