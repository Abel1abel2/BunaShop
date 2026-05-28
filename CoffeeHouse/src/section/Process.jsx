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
        start:'top+=150 center',
        end:'bottom center',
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
      <div className='white-div w-full flex -space-x-10 h-full '>
      
      {/*the 3d part*/}
      {isMobile?'':  <div className='cupContainer h-full w-full rounded-xl bg-[#311205]/10'>
        <CupSection />
      </div>}
    

    {/*the timeline*/}


      <div className='h-full lg:w-full w-[30%]    '>
        <div className='h-full w-full '>
        <div className='timeline  w-2 h-[1500px] bg-[#7A2D0D] relative  top-20 left-[50%] md:ml-[50%] rounded-lg'></div>
        <div className=' w-full min-h-[1600px]  flex flex-col  relative -top-380 items-center  justify-around  '>
              <img className='imgClass  z-10 lg:w-20 lg:h-20 w-14 h-14  ' alt='yor img not working' src={process[0].img} />
              <img className='imgClass z-10  lg:w-20 lg:h-20 w-14 h-14 ' src={process[1].img} />
              <img className='imgClass z-10  lg:w-20 lg:h-20 w-14 h-14 ' src={process[2].img} />
        </div>
        </div>
      
      
      </div>





      {/*the process*/}
    <div className='h-full lg:w-full  w-[70%]  flex flex-col justify-around bg-[#311205]/10'>
        <div className='cardClass lg:w-[90%] md:w-[250px]  w-[230px]  lg:min-h-[250px] min-h-[200px]  bg-[#311205]   rounded-t-3xl rounded-br-3xl text-white md:px-10 py-10 px-5  ring-3 ring-black/10 shadow-xl  relative top-20 md:left-2 lg:left-5 left-5 flex flex-col items-center justify-center  '>
    <h1 className='md:text-3xl text-xl relative -top-5'>
          {
            process[0].title
          }
          </h1>
          <p className='mb-1 mt-8 font-light lg:w-60 md:w-50 w-40  text-[12px] lg:text-[16px] relative top-3'>
            {process[0].description}
          </p>
        </div>
        <div className='cardClass  lg:w-[90%] md:w-[250px]  w-[230px] lg:min-h-[250px] min-h-[200px] bg-[#311205] rounded-t-3xl rounded-br-3xl text-white md:px-10 py-10 px-5 ring-3 ring-black/10 shadow-xl  relative  md:left-2 lg:left-5 left-5 top-20 flex flex-col justify-center items-center  '>
          <h1 className='md:text-3xl text-xl -top-5'>
          {
            process[1].title
          }
          </h1>
            <p className='mb-1 mt-8 font-light lg:w-60 md:w-50 w-45  text-[12px] lg:text-[16px] relative top-3'>
              {process[1].description}
          </p>
        </div> 
        <div className='cardClass  lg:w-[90%] md:w-[250px]  w-[230px] lg:min-h-[250px] min-h-[200px] bg-[#311205] rounded-t-3xl rounded-br-3xl text-white md:px-10 py-10 px-5 ring-3 ring-black/10 shadow-xl  relative  md:left-2 lg:left-5 left-5 top-20 flex flex-col justify-center items-center  '>
          <h1 className='md:text-3xl text-xl -top-5'>
          {
            process[2].title
          }
          </h1>
        <p className='mb-1 mt-8 font-light lg:w-60 md:w-50 w-45   text-[12px] lg:text-[16px] relative top-3'>
              {process[2].description}
          </p>
        </div>
</div>


      </div>
    </div>
  )
}

export default Process
