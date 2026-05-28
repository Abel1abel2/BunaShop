import React from 'react'

const Button = () => {
  return (
    <div className='relative top-35 lg:top-15 md:left-15 lg:left-3 cursor-pointer border-2  border-white   rounded-lg bg-[#FCCF6E] overflow-hidden lg:h-[66px] h-[50px] lg:w-[210px] w-[120px] group text-center '>
        <span className='absolute inset-0 origin-top w-full h-full scale-y-0  bg-[#442517]    group-hover:scale-y-100  duration-300'></span>
         <span className='absolute inset-0 bg-white opacity-30 rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 '></span>
        <span className='text-black relative top-3 lg:top-3 lg:text-[24px] text-[16px]  relative group-hover:text-white transition-colors duration-300 '>Shop Now</span>
    </div>
  )
}

export default Button
