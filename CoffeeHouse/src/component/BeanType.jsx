import React, { useRef } from 'react'
import { order } from '../constant'
import gsap from 'gsap'
import {useGSAP} from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const BeanType = () => {
  const containRef=useRef()
  const scrollCard=useRef()
  useGSAP(()=>{
    const mainTrigger=gsap.to(scrollCard.current,{
      x:'-150vw',
      ease:'none',
      scrollTrigger:{
        trigger:containRef.current,
        scrub:1.5,
        pin:true,
        start:'top-=90 top',
        end:'top+=1600 bottom-=100',
        anticipatePin:true,
        fastScrollEnd:true,
        invalidateOnRefresh:true,

       
     
      }
      
    })
    const boxes=gsap.utils.toArray('.productCard')
    boxes.forEach((box)=>{
      const randomRotation=gsap.utils.random(-25,25)
      const randomY=gsap.utils.random(-50,50)
      const randomOffset=gsap.utils.random(-100,100)
      gsap.to(box,{
        rotation:randomRotation,
        y:randomY,
        x:randomOffset,
        ease:'power1.inOut',
        scrollTrigger:{
          trigger:box,
          start:'left right',
          end:'right left',
          containerAnimation:mainTrigger,
          scrub:3,

        }

      })
    })
  },{scope:containRef})
  return (
    <div ref={containRef} className='overflow-hidden   '>
    
    <div className='lg:w-[50%] w-[70%] z-10 lg:h- h-15 bg-white/50 rounded-bl-[100px] rounded-br-[100px]  absolute items-center lg:left-[25%] left-[15%]  '>
    <h1 className='text-[#591C03] lg:text-4xl text-xl text-center relative top-3'>Our Product</h1>
    </div>


    
    <div ref={scrollCard}  className='w-[250vw] px-[10vw] relative   h-screen  bg-[#FCCF6E]  flex space-x-50 '>
    {
        order.map((item)=>(
    <div key={item.title} className='productCard bg-[#C7C6C3]/40 rounded-lg lg:w-[290px] w-[150px] lg:h-[55%] h-[40%]  relative lg:top-50 top-35  lg:left-70 left-15 border-5 border-[#7A2D0D]'>
        <div>
        <img className='lg:h-70 h-40 w-[100%]' src={item.img} />
        </div>
        <div >
          <h1 className='lg:text-xl text-[12px] w-55 lg:text-center text-left relative left-2'>{item.title}</h1>
        </div>
        <div className='px-10 -mt-2 '>
        <div className='lg:w-[75%] w-[65%] lg:h-10 h-8 bg-[#862802] rounded-lg relative top-3 left-5 cursor-pointer text-center '>
          <span className='text-white lg:text-[16px] text-[12px]  align-middle'>Order Now</span>
        </div>
        </div>
        
    </div>
        ))
    }
   
    </div>
    </div>
  )
}

export default BeanType
