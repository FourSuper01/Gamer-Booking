"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Navbar from "@/component/Home/TypeNavbar/Navbar";

export default function PaymentPage() {
  const router = useRouter();

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-[url('/backgraund.jpg')] bg-cover bg-center  flex flex-col items-center p-8 text-white ">
      {/* Payment Section */}
      <div className="w-full max-w-4xl bg-[#1E1E1E] rounded-md p-6 flex flex-col items-center mt-30">
        <h2 className="text-3xl font-bold mb-4">SCAN TO PAY</h2>
        <Image
          src="/QR.png" // ใส่รูป QR จริงแทน
          alt="QR Code"
          width={200}
          height={200}
          className="mb-4"
        />
        <div className="bg-[#463B3B] p-4 rounded-md text-center">
          <p>Order Summary</p>
          <p>Total : xx.xx Bath</p>
          <p>Order : #xxxxx</p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button
            className="bg-gray-200 text-black px-6 py-2 rounded-md"
            onClick={() => router.back()}
          >
            ← BACK
          </button>
          <button
            className="bg-[#802834] px-6 py-2 rounded-md"
            onClick={() => alert("ชำระเงินสำเร็จ!")}
          >
            NEXT →
          </button>
        </div>
      </div>
    </div>
    </>
  );
}
