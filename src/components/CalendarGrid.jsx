import React from "react";
import dayjs from "dayjs";
import EventCard from "./EventCard";

export default function CalendarGrid({ days, currentMonth, events }) {
  const today = dayjs();

  return (
    <div className="grid grid-cols-7 gap-2">
      {/* Weekday headers */}
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
        <div key={d} className="text-center font-semibold text-gray-600">
          {d}
        </div>
      ))}

      {/* Calendar cells */}
      {days.map((day, index) => {
        const isCurrentMonth = day.month() === currentMonth.month();
        const isToday = day.isSame(today, "day");

        const dayEvents = events.filter((ev) => dayjs(ev.date).isSame(day, "day"));

        return (
          <div
            key={index}
            className={`p-2 border rounded-lg min-h-[100px] flex flex-col ${
              isCurrentMonth ? "bg-white" : "bg-gray-50 text-gray-400"
            } ${isToday ? "border-blue-500" : "border-gray-200"}`}
          >
            <div className="text-sm font-medium mb-1">{day.date()}</div>
            <div className="flex flex-col overflow-y-auto">
              {dayEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
