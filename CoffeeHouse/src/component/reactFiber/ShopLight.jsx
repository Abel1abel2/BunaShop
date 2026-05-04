import React from 'react'

import * as THREE from 'three'

import { RectAreaLightHelper } from 'three-stdlib'
const ShopLight = () => {


  
  return (
   <>
  
 <rectAreaLight 

  intensity={5} 
  width={5}   // Make it bigger
  height={5}  // Make it bigger
  position={[0, 3, 5]}
  rotation={[Math.PI*-0.5,0,0]} 
/>
<pointLight position={[0,-4,0]} intensity={50} color="#ff0000" />
 
   </>
  )
}

export default ShopLight
