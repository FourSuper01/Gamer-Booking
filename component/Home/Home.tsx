import React from 'react'
import GamingHome from './GamingHome'
import Navbar from './TypeNavbar/Navbar'

const Home = () => {
  return (
    <div className="overflow-hidden">
      <Navbar />
      <GamingHome />
    </div>
  )
}
export default Home