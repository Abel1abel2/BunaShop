//import { useHelper } from '@react-three/drei'
//import React, { useRef } from 'react'

//import {RectAreaLightHelper} from 'three/examples/jsm/helpers/RectAreaLightHelper'
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib'
RectAreaLightUniformsLib.init()
const CupLight = () => {
    //const lightRef=useRef()
   // useHelper(lightRef,RectAreaLightHelper,'#ff0000')
  return (
   <>
   <rectAreaLight  args={['#fff',3,1,1]} position={[0,4,6]} rotation={[-Math.PI*0.5,0,0]} intensity={800} />
   </>
  )
}

export default CupLight
