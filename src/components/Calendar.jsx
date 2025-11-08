import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import { getMonthDays } from "../utils/dateUtils";
import CalendarHeader from "./CalendarHeader";
import CalendarGrid from "./CalendarGrid";
import eventsData from "../data/events.json";

export default function Calendar() {
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [days, setDays] = useState([]);

  useEffect(() => {
    setDays(getMonthDays(currentMonth.month(), currentMonth.year()));
  }, [currentMonth]);

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10">
      <CalendarHeader currentMonth={currentMonth} onPrev={() => setCurrentMonth(currentMonth.subtract(1, "month"))} onNext={() => setCurrentMonth(currentMonth.add(1, "month"))} />
      <CalendarGrid days={days} currentMonth={currentMonth} events={eventsData} />
    </div>
  );
}
