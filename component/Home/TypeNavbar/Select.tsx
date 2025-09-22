"use client";
import React from "react";

interface Props {
  onDateChange: (date: string) => void;
  onStartTimeChange: (time: string) => void;
  onEndTimeChange: (time: string) => void;
}

export default function Select({
  onDateChange,
  onStartTimeChange,
  onEndTimeChange,
}: Props) {
  return (
    <>
      {/* Date / Time Select */}
      <div className="w-full max-w-5xl flex justify-between mb-6 mt-20">
        <input
          type="date"
          onChange={(e) => onDateChange(e.target.value)}
          className="bg-gray-300 text-black px-4 py-2 rounded-md"
        />
        <input
          type="time"
          onChange={(e) => onStartTimeChange(e.target.value)}
          className="bg-gray-300 text-black px-4 py-2 rounded-md"
        />
        <input
          type="time"
          onChange={(e) => onEndTimeChange(e.target.value)}
          className="bg-gray-300 text-black px-4 py-2 rounded-md"
        />
      </div>
    </>
  );
}
