"use client";
import Image from "next/image";
import Footer from "./TypeNavbar/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center p-6 bg-image">
      <div className="grid grid-cols-3 gap-8 w-full max-w-7xl">
        
        {/* NEWS */}
        <div>
          <div className="bg-[#802834] text-white px-4 py-2 rounded-md w-fit mb-4">
            NEWS
          </div>
          <div className="space-y-6">
            {/* กล่องรูป */}
            <div className="w-full h-[220px] relative rounded-md overflow-hidden">
              <Image
                src="/farlight.jpg"
                alt="Farlight"
                width={600}   
                height={300}  
                className="object-cover"
              />
            </div>
            {/* กล่องรูป */}
            <div className="w-full h-[220px] relative rounded-md overflow-hidden">
              <Image
                src="/genshin-impact.jpg"
                alt="genshin impact"
                width={600}   
                height={300}
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* PROMOTIONS */}
        <div>
          <div className="bg-[#802834] text-white px-4 py-2 rounded-md w-fit mb-4">
            PROMOTIONS
          </div>
          {/* เนื้อหา Promation */}
          <div className="w-full h-[460px] bg-gray-300 rounded-md flex items-center justify-center text-gray-700 text-lg">
            PROMOTION CONTENT
          </div>
        </div>

        {/* GAMES */}
        <div>
          <div className="bg-[#802834] text-white px-4 py-2 rounded-md w-fit mb-4">
            GAMES
          </div>
          {/* กล่องทางด้านซ้ายที่รวมกัน 4 กล่อง */}
          <div className="grid grid-cols-2 gap-6">
            {/* กล่องรูป */}
            <div className="w-full h-[240px] relative rounded-md overflow-hidden">
              <Image
                src="/valorant.png"
                alt="Valorant"
                fill
                className="object-cover"
              />
            </div>
            {/* กล่องรูป */}
            <div className="w-full h-[240px] relative rounded-md overflow-hidden">
              <Image
                src="/eldenr.png"
                alt="Elden Ring"
                fill
                className="object-cover"
              />
            </div>
            {/* กล่องรูป */}
            <div className="w-full h-[200px] relative rounded-md overflow-hidden">
              <Image
                src="/Roblox.png"
                alt="Roblox"
                fill
                className="object-contain bg-black"
              />
            </div>
            {/* กล่องรูป */}
            <div className="w-full h-[200px] relative rounded-md overflow-hidden">
              <Image
                src="/FIFA.png"
                alt="Fifa 22"
                fill
                className="object-contain bg-black"
              />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
