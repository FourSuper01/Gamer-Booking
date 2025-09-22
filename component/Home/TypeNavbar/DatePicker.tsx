'use client'
import { useState } from "react";

export default function DatePicker() {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <div className="min-h-screen flex justify-center items-center p-6 bg-image">
      <div className="flex sp">
        <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 bg-gray-200"
      />
      {selectedDate && (
        <p className="mt-4 text-white">
          วันที่ที่คุณเลือก: <span className="font-bold">{selectedDate}</span>
        </p>
      )}
      </div>
    </div>
  );
}