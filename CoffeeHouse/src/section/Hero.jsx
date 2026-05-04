import React from 'react'
import Button from '../component/Button'
import BeanIcon from '../component/BeanIcon'
import HeroModel from '../component/reactFiber/HeroModel'
import { Canvas } from '@react-three/fiber'
import { useMediaQuery } from 'react-responsive'
import useDropDown from '../component/context/store'
import { links } from '../constant'
const Hero = () => {
  const isMobile=useMediaQuery({query:'(max-width:1024px)'})
  const dropDown=useDropDown(state=>state.isDropDown)
  return (
    <div className='h-[80dvh]  w-full bg-[#442517] lg:flex-row flex flex-col items-center space-y-0 lg:space-x-10 lg:items-center overflow-hidden '>
      {
        isMobile&&dropDown==true?<div className='absolute bg-white z-50 w-30 h-80 right-2  top-9 rounded-lg z-100 flex flex-col fixed space-y-10 items-center justify-center  '>
        {  links.map((item)=>(
                  <div className='flex flex-col group'>
                    <p className='poppins text-[#442517]  z-100   cursor-pointer text-[20px]' key={item.name}>{item.name}</p>
                    <span className='relative w-0 h-0.5 transition-all group-hover:w-full bg-black rounded-lg duration-300'></span>
                  </div>
                  ))}
        </div>:''
      }
    {/* headline,subline and button */}
      <div className='mt-30 ml-15 lg:ml-20 lg:mt-10'>
        <h1 className='playfairDisplay  text-[32px] text-white font-extrabold lg:text-[48px]  lg:w-130 w-70'>Best Coffe House  with Best <span className='text-[#FCCF6E]'>Flavour</span></h1>
        <p className='poppins text-white lg:w-110 w-90  mt-5'>welcome to Bunashop we provide fresh coffee made in the house.it make you to miss your home coffee</p>
        <Button />
        <BeanIcon />
      </div>

    {/* load model here */}
      <div className='lg:w-[50%] w-[70%] lg:h-[50%] h-[90%] lg:mt-25 mt-2 overflow-hidden'>
      
     <Canvas camera={{
        fov:70,
        near:0.1,
        far:1000,
        position:[0,isMobile?0.3:0,isMobile?1.7:1.9]
      }}>
        <HeroModel/>
      </Canvas>
      </div>
    </div>
  )
}

export default Hero
