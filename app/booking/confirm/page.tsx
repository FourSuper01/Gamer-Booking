"use client";

import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/component/Home/TypeNavbar/Navbar";
const pcs = [
  { id: 1, name: "เครื่องที่ 1", status: "available" },
  { id: 2, name: "เครื่องที่ 2", status: "available" },
  { id: 3, name: "เครื่องที่ 3", status: "unavailable" },
  { id: 4, name: "เครื่องที่ 4", status: "available" },
  { id: 5, name: "เครื่องที่ 5", status: "available" },
  { id: 6, name: "เครื่องที่ 6", status: "unavailable" },
];

export default function ConfirmPage() {
  const params = useSearchParams();
  const router = useRouter();
  const pcId = parseInt(params.get("pc") || "0");
  const pc = pcs.find((p) => p.id === pcId);

  if (!pc) {
    return <div className="text-white p-8">ไม่พบข้อมูลเครื่อง</div>;
  }

  return (
  <>
  <Navbar/>
    <div className="min-h-screen bg-[url('/backgraund.jpg')] bg-cover bg-center  flex flex-col items-center p-8 text-white">
      
      {/* Selected PC */}
      <div className="w-full max-w-4xl bg-[#1E1E1E] rounded-md p-6 flex flex-col items-center mt-30">
        <Image
          src="/com.png"
          alt={pc.name}
          width={300}
          height={200}
          className="rounded-md"
        />
        <div
          className={`mt-4 px-6 py-2 rounded-md ${
            pc.status === "available"
              ? "bg-green-600"
              : "bg-red-600"
          }`}
        >
          สถานะ : {pc.status === "available" ? "ว่าง" : "ไม่ว่าง"}
        </div>

        {pc.status === "available" ? (
          <div className="mt-6 flex gap-4">
            <button
              className="bg-[#802834] px-6 py-2 rounded-md"
              onClick={() => router.push(`/booking/confirm-detail?pc=${pc.name}`)}
            >
              ยืนยันการจอง
            </button>
            <button
              className="bg-gray-200 text-black px-6 py-2 rounded-md"
              onClick={() => router.back()}
            >
              ยกเลิก
            </button>
          </div>
        ) : (
          <button
            className="mt-6 bg-gray-200 text-black px-6 py-2 rounded-md"
            onClick={() => router.back()}
          >
            ย้อนกลับ
          </button>
        )}
      </div>
    </div>
  </>
  );
}
