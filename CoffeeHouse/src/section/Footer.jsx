import React from 'react'
import BunaShop from '../component/reactFiber/BunaShop'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib'

// Call this once at the top level of your app (outside the component)
RectAreaLightUniformsLib.init();
const Footer = () => {
  return (
    <div className='w-full lg:h-[100vh] h-[85vh] bg-[#170802] flex flex-col space-y-10 items-center'>
      {/* 3d model */}
      <div className='lg:w-[30%] w-[65%] bg-white/10 lg:h-140 h-100  rounded-br-[200px] rounded-bl-[200px]'>
    <BunaShop />
      </div>
      {/* links */}
      <div className='flex space-x-20 relative top-5'>
        <h3 className='text-white lg:text-2xl text-lg  cursor-pointer'>Home</h3>
        <h3 className='text-white lg:text-2xl text-lg cursor-pointer'>Culture</h3>
        <h3 className='text-white lg:text-2xl text-lg cursor-pointer'>About</h3>
        <h3 className='text-white lg:text-2xl text-lg  cursor-pointer'>Contact</h3>
      </div>

      {/* copy link */}
      <div className='relative top-8'>
        <p className='text-white font-thin'>&copy; 2026 BunaShop. All rights reserved.</p>
      </div>

    </div>
  )
}

export default Footer
