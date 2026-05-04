import { Canvas} from "@react-three/fiber"

import { OrbitControls} from "@react-three/drei"
import { Cup } from "../../Model/Cup"
import CupLight from "./CupLight"
import gsap from 'gsap'
import {useGSAP} from '@gsap/react'
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)
const CupSection = () => {
 
  useGSAP(()=>{
    gsap.fromTo('.cupAnimation',{
      
     
        y:0,
     
    },{
     
      y:1400,
      
      ease:'none',
        scrollTrigger:{
          trigger:'.cupContainer',
          start:'top+=100 center',
          end:'bottom center',
        
          scrub:5
        }
      }
    )
  },[])

 
    
  return (
    <div className='cupAnimation   h-100'>
      
    <Canvas>
        <CupLight/>
      
        <Cup  scale={4} position={[0,-1.8,-2]} rotation={[0.30,4.6,0]}/>
    </Canvas>
    </div>
  )
}

export default CupSection
//THREE.RectAreaLight('#fff',3,3,2):color,intensity,width,height