import React from 'react'
import Button from '../component/Button'
import BeanIcon from '../component/BeanIcon'
import HeroModel from '../component/reactFiber/HeroModel'
import { Canvas } from '@react-three/fiber'
import {View} from '@react-three/drei'
import { useMediaQuery } from 'react-responsive'
import useDropDown from '../component/context/store'
import { links } from '../constant'
const Hero = () => {
  const isMobile=useMediaQuery({query:'(max-width:1024px)'})
  const dropDown=useDropDown(state=>state.isDropDown)
  return (
    <div className='lg:min-h-[80dvh] max-h-[70dvh]  w-full lg: w-[100%] bg-[#442517] lg:flex-row flex flex-col justify-center items-center  overflow-hidden '>
      {
        isMobile&&dropDown==true?<div className='absolute py-2 bg-white/60 z-100 w-30 h-50 md:right-[24%] right-[8%]  top-[8%] rounded-lg  flex flex-col fixed   justify-between items-center  '>
        {  links.map((item,index)=>(
                  <div key={index} className='flex flex-col group'>
                    <p className='poppins text-lg text-black  z-100   cursor-pointer text-[20px]' key={item.name}>{item.name}</p>
                    <span className='relative w-0 h-0.5 transition-all group-hover:w-full bg-white rounded-lg duration-300'></span>
                  </div>
                  ))}
        </div>:''
      }
    {/* headline,subli ne and button */}
      <div className=' min-h-50 lg:min-h-80 '>
        
        <h1 className='relative lg:top-10 top-40 lg:left-0 md:left-15 left-10 playfairDisplay  lg:text-[32px] text-[18px] text-white font-extrabold lg:text-[48px]  lg:w-130 w-70'>Best Coffe House  with Best <span className='text-[#FCCF6E]'>Flavour</span></h1>
        <p className='poppins text-white lg:w-110 lg:left-0  md:left-15 left-10  text-[11px] lg:text-[15px] w-60 relative  top-43 lg:top-11'>welcome to Bunashop we provide fresh coffee made in the house.it make you to miss your home coffee</p>
        <Button />

        <BeanIcon />
      </div>/

    {/* load model here */}
      <div className='lg:w-[50%]  relative top-10 w-[90%] lg:h-[250px] h-[70%]  '>
      
     <Canvas camera={{
        fov:70,
        near:0.1,
        far:1000,
        position:[0,isMobile?0.3:0,isMobile?2:1.9]
      }}>
     
          <HeroModel/>
         
      </Canvas>
      </div>
    </div>
  )
}

export default Hero
