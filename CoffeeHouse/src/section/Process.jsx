import React from 'react'
import { process } from '../constant'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {useGSAP} from '@gsap/react'
import CupSection from '../component/reactFiber/CupSection'
import { useMediaQuery } from 'react-responsive'
gsap.registerPlugin(ScrollTrigger)
const Process = () => {
  useGSAP(()=>{
    
    
    gsap.fromTo('.timeline',{
      scaleY:0,
    },{
      transformOrigin:'top center',
      scaleY:1,
      ease:'none',
      scrollTrigger:{
        trigger:'.white-div',
        start:'top center',
        end:'bottom center',
        scrub:1.5,
          fastScrollEnd:true,
        
     
      
     
      }
    })
    const images=gsap.utils.toArray('.imgClass')
    images.forEach((img)=>{
      gsap.fromTo(img,{
        scale:0,
      },{
        scale:1,
        scrollTrigger:{
          trigger:img,
          start:'top center',
          end:'bottom center',
          scrub:1.5,
           fastScrollEnd:true,
         
       
       
      
        }
      })
    })

    const cards=gsap.utils.toArray('.cardClass')
    cards.forEach((card)=>{
      gsap.fromTo(card,{
        autoAlpha:0,
     

      },
      {
      
        autoAlpha:1,
        scrollTrigger:{
        trigger:card,
        start:'top+=80 center',
        end:'bottom-=150 center',
        scrub:1.5,
          fastScrollEnd:true,
     
      
        }
      }
    )
    })

  },[])

    const isMobile=useMediaQuery({query:'(max-width:768px)'})
  
  
  return (

    <div className='w-full h-400 md:px-10 md:py-5 '>
      <div className='white-div w-full flex -space-x-10  h-full bg-white'>
      
      {/*the 3d part*/}
      {isMobile?'':  <div className='cupContainer h-full w-full '>
        <CupSection />
      </div>}
    

    {/*the timeline*/}


      <div className='h-full w-full  '>
        <div className='h-full w-full  '>
        <div className='timeline  w-2 h-full bg-[#7A2D0D] mt-10 ml-[10%] md:ml-[50%] rounded-lg'></div>
        <div className='h-full w-full flex flex-col   -mt-320 space-y-80 ml-1 md:ml-[36%] lg:ml-[42%]'>
              <img className='imgClass  z-10 w-20 h-20  ' src={process[0].img} />
              <img className='imgClass z-10  w-20 h-20 ' src={process[1].img} />
              <img className='imgClass z-10  w-20 h-20 ' src={process[2].img} />
        </div>
        </div>
      
      
      </div>





      {/*the process*/}
    <div className='h-full w-full py-50   flex flex-col justify-between'>
        <div className='cardClass w-[95%] md:w-[80%] h-62.5  bg-[#311205] overflow-y-hidden rounded-t-3xl rounded-br-3xl text-white md:px-10 py-10 px-5  ring-3 ring-black/10 shadow-xl '>
    <h1 className='md:text-3xl text-2xl'>
          {
            process[0].title
          }
          </h1>
          <p className='mb-1 mt-8 '>
            {process[0].description}
          </p>
        </div>
        <div className='cardClass overflow-y-hidden  w-[95%] md:w-[80%] h-[250px] bg-[#311205] rounded-t-3xl rounded-br-3xl text-white md:px-10 py-10 px-5 ring-3 ring-black/10 shadow-xl'>
          <h1 className='md:text-3xl text-2xl'>
          {
            process[1].title
          }
          </h1>
          <p className='mb-1 mt-8  '>
            {process[1].description}
          </p>
        </div>
        <div className='cardClass overflow-y-hidden  w-[95%] md:w-[80%] h-[250px] bg-[#311205] rounded-t-3xl rounded-br-3xl text-white md:px-10 py-10 px-5  ring-3 ring-black/10 shadow-xl '>
          <h1 className='md:text-3xl text-2xl'>
          {
            process[2].title
          }
          </h1>
          <p className='mb-1 mt-8  '>
            {process[2].description}
          </p>
        </div>
</div>


      </div>
    </div>
  )
}

export default Process
