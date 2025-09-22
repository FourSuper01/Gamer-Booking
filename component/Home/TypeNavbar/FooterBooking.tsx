// import React from 'react'
// import Image from 'next/image'
// import Link from 'next/link'

// const FooterBooking = () => {
//   return (
//     <div className="bg-[#802834] duration-200 h-[10vh] z-[100] fixed w-full flex items-center bottom-0 justify-between">
//         {/*box ทางซ้าย */}
//         <div className='flex items-center w-full'>
//             {/* Box BACK*/}
//             <Link href="/booking">
//             <button className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2">
//                 <Image 
//                     src="/computer.png"
//                     alt="computer"
//                     width={40}
//                     height={40}
//                     className="object-contain ml-4"
//                 />
//                 <h1 className='ml-5 text-black font-bold text-2xl'>BACK</h1>
//             </button>
//             </Link>
//         </div>
//         {/* box ทางขวา */}
//         <div className='flex items-center w-full justify-end mr-20'>
//             {/* Box NEXT*/}
//             <button className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2">
//                 <Image 
//                     src="/logout.png"
//                     alt="Logout"
//                     width={40}
//                     height={40}
//                     className="object-contain ml-4"
//                 />
//                 <h1 className='ml-5 text-black font-bold text-3xl'>NEXT</h1>
//             </button>
//         </div>
//     </div>
//   )
// }
// export default FooterBooking

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface FooterBookingProps {
  selectedPC: number | null;
}

const FooterBooking = ({ selectedPC }: FooterBookingProps) => {
  const router = useRouter();

  const handleNext = () => {
    if (selectedPC === null) {
      alert("กรุณาเลือกเครื่องคอมพิวเตอร์ก่อน");
      return;
    }

    // เปลี่ยน path หรือ query ตามต้องการ
    router.push(`/booking/confirm?pc=${selectedPC}`);
  };

  return (
    <div className="bg-[#802834] duration-200 h-[10vh] z-[100] fixed w-full flex items-center bottom-0 justify-between">
        {/*box ทางซ้าย */}
        <div className='flex items-center w-full'>
            {/* Box BACK*/}
            <Link href="/">
            <button className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2">
                <h1 className='ml-15 text-black font-bold text-3xl'>⬅ BACK</h1>
            </button>
            </Link>
        </div>

        {/* box ทางขวา */}
        <div className='flex items-center w-full justify-end mr-20'>
            {/* Box NEXT*/}
            <button
              onClick={handleNext}
              className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2"
            >
                <h1 className='ml-15 text-black font-bold text-3xl '>NEXT ➡</h1>
            </button>
        </div>
    </div>
  )
}

export default FooterBooking
