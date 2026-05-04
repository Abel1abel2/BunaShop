//import { useHelper } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'
const HeroLight = () => {
  const lightRef=useRef()
  //useHelper(lightRef,THREE.DirectionalLightHelper,0.5)
  return (
    <>
    <primitive object={new THREE.RectAreaLight("#ffffff",3,3,2)}
    position={[0,0,2]}
    intensity={1}
    />
    <directionalLight ref={lightRef} intensity={2} position={[1,1,1]} />
    </>
  )
}

export default HeroLight
