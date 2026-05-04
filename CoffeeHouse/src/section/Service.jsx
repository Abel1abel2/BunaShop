import React, { useRef } from 'react'
import { service } from '../constant'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const Service = () => {
 
  return (
    <div className='w-full lg:px-20 md:px-15 px-10 lg:py-15 md:py-10 mt-2 py-5 rounded-lg bg-[#591C03] '>
      <div className='w-full h-full lg:px-20 md:px-10 px-2 '> 

    
        <div className='flex lg:space-x-50 md:space-x-20 lg:px-10 md:px-5 space-x-10 md:mb-25 mb-15 '>
          <img className='imgs w-[40%]  md:h-[480px] h-[350px] ' src={service[0].img} />
          <div  className='details lg:w-[500px] md:w-[400px] w-[200px] h-[30%] ml-5 md:mt-50 mt-15 border-2 rounded-[25px] bg-[#121212]/30  border-[#FCCF6E] lg:px-5 md:px-3 px-2  lg:py-8 md:py-6 py-4 '>
            <h1 className='poppins text-white lg:text-3xl md:text-xl text-lg font-bold mb-8'>{service[0].title}</h1>
            <p className='poppins text-white lg:text-[14px] md:text-[12px] text-[10px]'>{service[0].description}</p>
          <button className='bg-black text-white lg:h-14 md:h-12 h-10 lg:w-50 md:w-35  w-25 rounded-lg lg:mt-3 md:mt-4 mt-2 md:mb-3 lg:ml-9 md:ml-12 ml-6 cursor-pointer'>Shop Now</button>
          </div>
        </div>


          <div className='flex lg:space-x-50 md:space-x-20 lg:px-10 md:px-5 space-x-10 md:mb-25 mb-15 '>
        <div  className='details lg:w-[550px] md:w-[500px] w-[200px] h-[30%] ml-5 md:mt-30 mt-15 border-2 rounded-[25px] bg-[#121212]/30 border-[#FCCF6E] lg:px-5 md:px-3 px-2  lg:py-5 md:py-6 py-4'>
            <h1 className='poppins text-white lg:text-3xl md:text-xl text-lg font-bold mb-3'>{service[1].title}</h1>
            <p className='poppins text-white lg:text-[14px] md:text-[12px] text-[10px]'>{service[1].description}</p>
            <button className='bg-black text-white lg:h-14 md:h-12 h-10 lg:w-50 md:w-45  w-25 rounded-lg lg:mt-3 md:mt-2 mt-1  md:mb-3 lg:ml-9 md:ml-6  ml-6 cursor-pointer'>Shop Now</button>
          </div>
          <img className=' imgs w-[40%]  md:h-[480px] h-[350px] md:ml-15 ml-2' src={service[1].img} />
        </div>


           <div className='flex lg:space-x-50 md:space-x-20 lg:px-10 md:px-5 space-x-10 md:mb-25 mb-15'>
          <img  className='details w-[40%]  md:h-[480px] h-[350px] '  src={service[2].img} />
           <div  className='imgs lg:w-[500px] md:w-[450px] w-[250px] h-[30%]  ml-5 md:mt-50 mt-15 border-2 rounded-[25px] bg-[#121212]/30 border-[#FCCF6E] lg:px-5 md:px-3 px-2  lg:py-8 md:py-6 py-4 '>
            <h1 className='poppins text-white lg:text-3xl md:text-xl text-lg font-bold mb-3'>{service[2].title}</h1>
             <p className='poppins text-white lg:text-[14px] md:text-[12px] text-[10px]'>{service[2].description}</p>
              <button className='bg-black text-white lg:h-14 md:h-12 h-10 lg:w-50 md:w-35  w-25 rounded-lg lg:mt-3 md:mt-4 mt-1 md:mb-1 lg:ml-9 md:ml-12 ml-6 cursor-pointer'>Shop Now</button>
          </div>
        </div>
       
      </div>
    </div>
  )
}

export default Service
