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
        end:'top+=1500 bottom',
        anticipatePin:true,
        fastScrollEnd:true,
        invalidateOnRefresh:true,
       
     
      }
      
    })
    const boxes=gsap.utils.toArray('.productCard')
    boxes.forEach((box)=>{
      const randomRotation=gsap.utils.random(-35,35)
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
    <div ref={containRef} className='overflow-hidden mt-80 relative'>
    <div className='w-[50%] z-10 h-20 bg-white/50 rounded-bl-[100px] rounded-br-[100px]  absolute ml-[350px]  '>
    <h1 className='text-[#591C03] text-4xl ml-[300px] mt-[20px]'>Our Product</h1>
    </div>
    <div ref={scrollCard}  className='w-[250vw] px-[10vw] relative  h-screen  bg-[#FCCF6E]  flex space-x-20 '>
   
    {
        order.map((item)=>(
    <div key={item.title} className='productCard bg-[#C7C6C3]/40 rounded-lg w-[290px] h-[60%] mt-[180px] border-5 border-[#7A2D0D]'>
        <div>
        <img className='h-70 w-[100%]' src={item.img} />
        </div>
        <div className='px-10 py-5 '>
          <h1 className='text-xl w-55'>{item.title}</h1>
        </div>
        <div className='px-10 -mt-2 '>
        <div className='w-50 h-10 bg-[#862802] rounded-lg py-1 cursor-pointer'>
          <span className='text-white  ml-15  '>Order Now</span>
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
