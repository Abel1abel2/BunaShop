import React from 'react'

const Button = () => {
  return (
    <div className='relative top-45 lg:top-15 md:left-15 lg:left-3 left-45 cursor-pointer border-2  border-white   rounded-lg bg-[#FCCF6E] overflow-hidden lg:h-[66px] h-[25px] lg:w-[210px] w-[80px] group text-center '>
        <span className='absolute inset-0 origin-top w-full h-full scale-y-0  bg-[#442517]    group-hover:scale-y-100  duration-300'></span>
         <span className='absolute inset-0 bg-white opacity-30 rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 '></span>
        <span className='text-black relative -top-1 lg:top-3 lg:text-[24px] text-[11px]  relative group-hover:text-white transition-colors duration-300 '>Shop Now</span>
    </div>
  )
}

export default Button
