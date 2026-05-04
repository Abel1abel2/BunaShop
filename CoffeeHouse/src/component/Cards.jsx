import React from 'react'
import { products } from '../constant'
import CountUp from 'react-countup'
const Cards = () => {
  return (
    <div className='grid grid-cols-2  md:grid-cols-4   h-full  w-full  '>
      {
        products.map((item) => (
          <div className='md:w-[90%] lg:w-[80%] w-[90%] h-[80%] md:h-[50%] bg-[#FCCF6E] rounded-[28px] flex flex-col items-center space-y-2 lg:space-x-10' key={item.title}>

            <div className='w-full py-3 px-7 '>
              <img className='md:w-8 md:h-8 w-5 h-5' src={item.img} alt='img not found' />
            </div>
            <h1 className='md:text-[32px] lg:text-[48px] text-[24px] font-bold -mt-1 '>
              <CountUp enableScrollSpy={true} suffix={item.sign} end={item.amount} />
            </h1>
            <h4 className='poppins md:text-[14px] lg:text-[18px] text-[14px] mt-2 '>{item.title}</h4>

          </div>
        ))
      }
    </div>
  )
}

export default Cards
