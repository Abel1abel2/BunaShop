import { Float, OrbitControls } from '@react-three/drei'
import React from 'react'
import { BunaModel } from '../../Model/BunaModel'
import HeroLight from './HeroLight'
import { useMediaQuery } from 'react-responsive'


const HeroModel = () => {
  const isMobile=useMediaQuery({query:'(max-width:768px)'})
  return (
    <>
   
    <HeroLight />
  
    <Float
     speed={2}  
     rotationIntensity={0.3}
     floatRange={[0,1]}
    
     >
    <BunaModel position={[isMobile?0.1:0.5,isMobile?-0.5:-5.4,isMobile?1.5:0.8]} scale={isMobile?0.2:1.7}  rotation={[Math.PI*0.15,Math.PI,0]}/>
    </Float>
   
    </>
      
    
  )
}

export default HeroModel
