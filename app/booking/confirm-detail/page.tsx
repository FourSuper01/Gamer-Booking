"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/component/Home/TypeNavbar/Navbar";

export default function ConfirmDetailPage() {
  const router = useRouter();
  const params = useSearchParams();
  const pc = params.get("pc") || "เครื่องที่ 1";

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-[url('/backgraund.jpg')] bg-cover bg-center  flex flex-col">
    
      {/* Content */}
      <main className="flex-1 flex flex-col md:flex-row justify-center items-center p-8 text-white space-y-6 md:space-y-0 md:space-x-10">
        {/* PC Image */}
        <div className="bg-gray-900 p-4 rounded-xl shadow-lg">
          <Image
            src="/com.png"
            alt="PC Setup"
            width={400}
            height={250}
            className="rounded-lg"
          />
          <div className="text-center bg-[#802834] text-white mt-2 py-2 rounded">
            {pc}
          </div>
        </div>

        {/* รายการจอง */}
        <div className="space-y-6 w-full max-w-sm">
          <div className="bg-[#1E1E1E] text-white p-4 rounded-lg shadow">
            <h2 className="font-bold text-lg mb-2">รายการจอง</h2>
            <p>PC : {pc}</p>
            <p>วัน : วว/ดด/ปป</p>
            <p>ชั่วโมง : xxx</p>
            <p>ราคา : xxx</p>
          </div>

          {/* Redeem Points */}
          <div className="bg-[#1E1E1E] text-white p-4 rounded-lg shadow">
            <h2 className="font-bold text-lg mb-2">REDEEM POINTS</h2>
            <div className="flex items-center justify-between mb-3">
              <span>POINTS BALANCE</span>
              <input
                type="text"
                value="000"
                readOnly
                className="bg-gray-800 text-center w-16 rounded px-2 py-1"
              />
            </div>
            <p className="text-sm mb-2">*1000 POINTS = 1 BAHT</p>
            <div className="flex items-center justify-between">
              <span>ส่วนลดที่แลกคะแนน</span>
              <input
                type="text"
                value="000"
                readOnly
                className="bg-gray-800 text-center w-16 rounded px-2 py-1"
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer Buttons */}
      <footer className="bg-[#802834] duration-200 h-[10vh] z-[100] fixed w-full flex items-center bottom-0 justify-between">
        <button
          onClick={() => router.back()}
          className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2"
        >
          <h1 className='ml-15 text-black font-bold text-3xl' >⬅ BACK</h1>
        </button>
        <button
          onClick={() => router.push("/booking/payment")}
          className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2"
        >
          <h1 className='ml-15 text-black font-bold text-3xl' >NEXT ➡</h1>
        </button>
      </footer> 
    </div>
    </>
  );
}
