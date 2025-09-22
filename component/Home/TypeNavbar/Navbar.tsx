import React from 'react'
import Image from 'next/image'

const Navbar = () => {
  return (
    <div className="bg-[#802834] duration-200 h-[10vh] z-[100] fixed w-full flex items-center justify-between">
        {/* Button Profile */}
        <div className="flex items-center w-full ml-20">
            {/* Image */}
            <button className="flex items-center">
                <Image 
                    src="/persona.jpg"
                    alt="profile"
                    width={85}
                    height={60}
                    className="object-cover rounded-full z-10"
                />
                {/* Box HELLO! USERNAME */}
                <div className="-ml-5 h-17 w-70 bg-white rounded-md flex items-center px-6 shadow-lg">
                    <h1 className='font-bold text-[#802834] text-2xl'>HELLO! USERNAME</h1>
                </div>
            </button>
        </div>
        {/* Button info + Button Point */}
        <div className='flex items-center gap-4 mr-20'>
                {/* Button info */}
                <button>
                    <div className='h-17 w-17 flex items-center justify-center rounded-md bg-white hover:bg-gray-200 transition'>
                        <Image 
                            src="/person+info+filled.png"                                
                            alt="info"
                            width={30}
                            height={30}
                            className="object-contain"
                        />
                    </div>
                </button>
                {/* Button Point */}
                <button>
                    <div className="h-17 w-60 bg-white rounded-md">
                        <h1 className=' text-black font-bold'>POINT BALANCE</h1>
                        <h1 className='text-2xl text-[#802834] font-bold'>000.00</h1>
                    </div>
                </button>
            </div>
    </div>
  )
}
export default Navbar