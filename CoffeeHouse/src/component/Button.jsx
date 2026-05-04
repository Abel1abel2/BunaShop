import React from 'react'

const Button = () => {
  return (
    <div className='mt-5 sm:mt-10 cursor-pointer border-2 border-white  p-4 relative rounded-lg bg-[#FCCF6E] overflow-hidden h-[66px] w-[210px] group text-center '>
        <span className='absolute inset-0 origin-top w-full h-full scale-y-0  bg-[#442517]    group-hover:scale-y-100  duration-300'></span>
         <span className='absolute inset-0 bg-white opacity-30 rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 '></span>
        <span className='text-black text-[24px]  relative group-hover:text-white transition-colors duration-300 '>Shop Now</span>
    </div>
  )
}

export default Button
