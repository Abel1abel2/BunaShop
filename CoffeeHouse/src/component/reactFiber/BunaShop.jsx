import React, { Suspense } from 'react'

import { Canvas } from '@react-three/fiber'
import ShopLight from './ShopLight.jsx'
import { Jebena } from '../../Model/Jebena.jsx'
import { OrbitControls } from '@react-three/drei'

const BunaShop = () => {
  return (
    <Canvas>
 
       
        <ShopLight/>
        <Jebena scale={12} position={[0,-2,0]} />
      
    </Canvas> 
  )
}

export default BunaShop
