import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className="bg-[#802834] duration-200 h-[10vh] z-[100] fixed w-full flex items-center bottom-0 justify-between">
        {/* 2 box ทางซ้าย */}
        <div className='flex items-center w-full'>
            {/* Box BOOKING*/}
            <Link href="/booking">
            <button className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2">
                <Image 
                    src="/computer.png"
                    alt="computer"
                    width={40}
                    height={40}
                    className="object-contain ml-4"
                />
                <h1 className='ml-5 text-black font-bold text-2xl'>BOOKING</h1>
            </button>
            </Link>
            {/* Box HISTORY*/}
            <button className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2">
                <Image 
                    src="/clock.png"
                    alt="History"
                    width={40}
                    height={40}
                    className="object-contain ml-4"
                />
                <h1 className='ml-5 text-black font-bold text-2xl'>History</h1>
            </button>
        </div>
        {/* box ทางขวา */}
        <div className='flex items-center w-full justify-end mr-20'>
            {/* Box LOGOUT*/}
            <button className="h-17 w-60 bg-white rounded-md ml-20 flex items-center gap-2">
                <Image 
                    src="/logout.png"
                    alt="Logout"
                    width={40}
                    height={40}
                    className="object-contain ml-4"
                />
                <h1 className='ml-5 text-black font-bold text-3xl'>LOGOUT</h1>
            </button>
        </div>
    </div>
  )
}
export default Footer