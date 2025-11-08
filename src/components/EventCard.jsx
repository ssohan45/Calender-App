import React from "react";

export default function EventCard({ event }) {
  return (
    <div className="bg-blue-100 border-l-4 border-blue-500 text-blue-700 px-2 py-1 rounded text-xs mt-1 shadow-sm">
      <p className="font-semibold">{event.title}</p>
      <p>{event.time} • {event.duration}</p>
    </div>
  );
}
