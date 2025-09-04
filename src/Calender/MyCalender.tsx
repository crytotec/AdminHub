import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

function MyCalendar() {
  const [date, setDate] = useState<Date | [Date | null, Date | null] | null>(new Date());

  const handleChange = (value: Date | [Date | null, Date | null] | null) => {
    setDate(value);
  };

  return (
    <div className="flex justify-center flex-col items-center w-full max-w-2xl mx-auto">
      <h1 className="text-lg font-bold mb-2">📅 Interactive Calendar</h1>
      <Calendar selectRange={true} onChange={handleChange} value={date} />
      <p className="mt-2">
        You selected:{" "}
        {date instanceof Date
          ? date.toDateString()
          : Array.isArray(date)
          ? `${date[0]?.toDateString() || "?"} - ${date[1]?.toDateString() || "?"}`
          : "No date selected"}
      </p>
    </div>
  );
}

export default MyCalendar;
