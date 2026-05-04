import React from 'react'
import BunaShop from '../component/reactFiber/BunaShop'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib'

// Call this once at the top level of your app (outside the component)
RectAreaLightUniformsLib.init();
const Footer = () => {
  return (
    <div className='w-full h-[100vh] bg-[#170802] flex flex-col space-y-10 items-center'>
      {/* 3d model */}
      <div className='w-[30%] bg-white/10 h-140   rounded-br-[200px] rounded-bl-[200px]'>
    <BunaShop />
      </div>
      {/* links */}
      <div className='flex space-x-20'>
        <h3 className='text-white text-2xl cursor-pointer'>Home</h3>
        <h3 className='text-white text-2xl cursor-pointer'>Culture</h3>
        <h3 className='text-white text-2xl cursor-pointer'>About</h3>
        <h3 className='text-white text-2xl cursor-pointer'>Contact</h3>
      </div>

      {/* copy link */}
      <div className='mt-10 mb-10'>
        <p className='text-white font-thin'>&copy; 2026 BunaShop. All rights reserved.</p>
      </div>

    </div>
  )
}

export default Footer
