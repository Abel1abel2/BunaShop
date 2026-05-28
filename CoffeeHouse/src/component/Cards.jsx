import React from 'react'
import { products } from '../constant'
import CountUp from 'react-countup'
const Cards = () => {
  return (
    <div className='grid grid-cols-2  md:grid-cols-4 items-center   h-full  w-full  '>
      {
        products.map((item) => (
          <div className='relative left-8 md:w-[90%] lg:w-[70%] w-[70%] h-[70%] md:h-[50%] bg-[#FCCF6E] rounded-[28px] flex flex-col items-center space-y-2 lg:space-x-10' key={item.title}>

            <div className='w-full relative left-5 top-2   '>
              <img className='md:w-8  md:h-8 w-5 h-5' src={item.img} alt='img not found' />
            </div>
            <h1 className='md:text-[32px] lg:text-[48px] text-[18px] font-bold relative top-5 lg:top-2 '>
              <CountUp enableScrollSpy={true} suffix={item.sign} end={item.amount} />
            </h1>
            <h4 className='poppins md:text-[14px] lg:text-[18px] text-[12px] relative lg:top-5 top-10  '>{item.title}</h4>

          </div>
        ))
      }
    </div>
  )
}

export default Cards
