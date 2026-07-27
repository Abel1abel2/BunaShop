import React, { useRef } from 'react'
import { service } from '../constant'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
const Service = () => {
 
  return (
    <div className='w-full   '>
      <div className='w-full  h-full   '> 

    
        <div className='flex lg:min-h-[650px] md:min-h-[440px] min-h-[400px] relative top-20  bg-red-200 '>
          <img className='imgs relative left-15 top-10  md:left-30 w-[30%] lg:h-[480px] md:h-[300px] h-[200px] ' src={service[0].img} />
          <div  className='details flex flex-col items-center justify-center relative lg:top-80 md:top-35 md:left-50 left-30 top-15 w-[30%] md:w-[40%] lg:w-[42%] h-[200px]  border-2 rounded-[25px] bg-[#121212]/30  border-[#FCCF6E]  '>
            <h1 className='poppins relative -top-2 text-white lg:text-3xl md:text-xl text-[12px] font-bold '>{service[0].title}</h1>
            <p className='poppins  relative text-white lg:text-[14px] md:text-[12px] font-extralight text-[8px]'>{service[0].description}</p>
          <button className='bg-black text-white text-[8px] lg:text-[16px] lg:w-[45%] w-[55%] h-[15%] lg:h-[28%] lg:w-[30%] rounded-lg relative top-4 lg:top-4 lg:left-20 -left-2 cursor-pointer'>Shop Now</button>
          </div>

        </div>

         
             <div className='flex lg:min-h-[650px] md:min-h-[440px] min-h-[400px] relative top-20  bg-green-200 '>
            <div  className='details flex flex-col items-center justify-center relative lg:top-80 md:top-35 lg:left-20 md:left-10 left-15 top-15 w-[30%] md:w-[40%] lg:w-[42%] h-[200px]  border-2 rounded-[25px] bg-[#121212]/30  border-[#FCCF6E]  '>
         <h1 className='poppins relative -top-2 text-white lg:text-3xl md:text-xl text-[12px] font-bold '>{service[1].title}</h1>
            <p className='poppins  relative text-white lg:text-[14px] md:text-[12px] font-extralight text-[8px]'>{service[1].description}</p>
          <button className='bg-black text-white text-[8px] lg:text-[16px] lg:w-[45%] w-[55%] h-[15%] lg:h-[28%] lg:w-[30%] rounded-lg relative top-2 lg:-top-1 lg:left-20 -left-2 cursor-pointer'>Shop Now</button>
          </div>
          <img className='imgs relative left-28 top-10  md:left-30 lg:left-50 w-[30%] lg:h-[480px] md:h-[300px] h-[200px] ' src={service[0].img} />
         </div>


             <div className='flex lg:min-h-[650px] md:min-h-[440px] min-h-[400px] relative top-20  bg-yellow-200 '>
          <img className='imgs relative left-15 top-10  md:left-30 w-[30%] lg:h-[480px] md:h-[300px] h-[200px] ' src={service[0].img} />
          <div  className='details flex flex-col items-center justify-center relative lg:top-80 md:top-35 md:left-50 left-30 top-15 w-[30%] md:w-[40%] lg:w-[42%] h-[200px]  border-2 rounded-[25px] bg-[#121212]/30  border-[#FCCF6E]  '>
           <h1 className='poppins relative -top-2 text-white lg:text-3xl md:text-xl text-[12px] font-bold '>{service[2].title}</h1>
            <p className='poppins  relative text-white lg:text-[14px] md:text-[12px] font-extralight text-[8px]'>{service[2].description}</p>
          <button className='bg-black text-white text-[8px] lg:text-[16px] lg:w-[45%] w-[55%] h-[15%] lg:h-[28%] lg:w-[30%] rounded-lg relative top-2 lg:top-3 lg:left-20 -left-2 cursor-pointer'>Shop Now</button>
          </div>

        </div>
       
      </div>
    </div>
  )
}

export default Service
