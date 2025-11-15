
import Calendar from "./components/calendar/calendar";
import { dateYMD } from "./components/calendar/calendar-utils";

export default function App() {
  return (
    <div style={{ padding: "40px" }}>
      <Calendar date={dateYMD(2025, 11, 15)} />
    </div>
  );
}
