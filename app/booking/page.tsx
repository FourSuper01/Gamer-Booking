// import FooterBooking from "@/component/Home/TypeNavbar/FooterBooking"
// import Navbar from "@/component/Home/TypeNavbar/Navbar"

// const page = () => {
//   return (
//     <>
//     <Navbar/>

//     <FooterBooking/>
//     </>
    
//   )
// }
// export default page

"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/component/Home/TypeNavbar/Navbar";
import FooterBooking from "@/component/Home/TypeNavbar/FooterBooking";
import Select from "@/component/Home/TypeNavbar/Select";

const pcs = [
  { id: 1, name: "เครื่องที่ 1", status: "available" },
  { id: 2, name: "เครื่องที่ 2", status: "available" },
  { id: 3, name: "เครื่องที่ 3", status: "unavailable" },
  { id: 4, name: "เครื่องที่ 4", status: "available" },
  { id: 5, name: "เครื่องที่ 5", status: "available" },
  { id: 6, name: "เครื่องที่ 6", status: "unavailable" },
];

export default function BookingPage() {
   const [selectedPC, setSelectedPC] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");

  const router = useRouter();

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-[url('/backgraund.jpg')] bg-cover bg-center flex flex-col items-center p-8 text-white">
      <Select
  onDateChange={setSelectedDate}
  onStartTimeChange={setStartTime}
  onEndTimeChange={setEndTime}
      />

      {/* PC Selection */}
      <div className="w-full max-w-5xl grid grid-cols-3 gap-6">
        {pcs.map((pc) => (
          <div
            key={pc.id}
            onClick={() => setSelectedPC(pc.id)}
            className={`cursor-pointer rounded-md overflow-hidden shadow-lg border-2 ${
              selectedPC === pc.id
                ? "border-yellow-400"
                : "border-transparent"
            }`}
          >
            <Image
              src="/com.png"
              alt={pc.name}
              width={300}
              height={200}
              className="w-full h-40 object-cover"
            />
            <div className="bg-[#802834] text-center py-2">
              {pc.name}
            </div>
          </div>
        ))}
      </div>
      <FooterBooking selectedPC={selectedPC} />
    </div>
    </>
  );
}
