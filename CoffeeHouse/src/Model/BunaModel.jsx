import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import * as THREE from 'three'
export function BunaModel(props) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('/glb/BunaShop.glb')
  const { actions } = useAnimations(animations, group)
 
  useEffect(()=>{
    const animation1=actions.cupAnimation
    const animation2=actions.poutchAnimation
    animation1.setLoop(THREE.LoopOnce)
    animation1.clampWhenFinished=true
    animation2.setLoop(THREE.LoopOnce)
    animation2.clampWhenFinished=true
    setTimeout(()=>{
     animation1?.play()
    animation2?.play()
    },500)
  
  },[actions])
  return (
    <group ref={group} {...props} dispose={null}>
      <group name="Scene">
        <mesh
          name="table"
          castShadow
          receiveShadow
          geometry={nodes.table.geometry}
          material={materials['Wood 124']}
          position={[0.329, 1.93, 2.264]}
          scale={[1.639, 0.027, 0.663]}
        />
        <group name="coffeeLiquid" position={[0.329, 2.09, 2.241]} scale={[0.582, 0.242, 0.565]}>
          <mesh
            name="Cube001"
            castShadow
            receiveShadow
            geometry={nodes.Cube001.geometry}
            material={materials['Material.004']}
          />
          <mesh
            name="Cube001_1"
            castShadow
            receiveShadow
            geometry={nodes.Cube001_1.geometry}
            material={materials['Material.001']}
          />
          <mesh
            name="Cube001_2"
            castShadow
            receiveShadow
            geometry={nodes.Cube001_2.geometry}
            material={materials['Material.003']}
          />
          <mesh
            name="Cube001_3"
            castShadow
            receiveShadow
            geometry={nodes.Cube001_3.geometry}
            material={materials['Material.002']}
          />
        </group>
        <group name="Plane" position={[1.012, 4.223, 3.174]} scale={0}>
          <mesh
            name="Plane_1"
            castShadow
            receiveShadow
            geometry={nodes.Plane_1.geometry}
            material={materials.front}
          />
          <mesh
            name="Plane_2"
            castShadow
            receiveShadow
            geometry={nodes.Plane_2.geometry}
            material={materials.back}
          />
          <mesh
            name="Plane_3"
            castShadow
            receiveShadow
            geometry={nodes.Plane_3.geometry}
            material={materials.Material}
          />
        </group>
        <group name="Circle045" position={[-0.411, 3.333, 2.984]} scale={0}>
          <mesh
            name="Circle021"
            castShadow
            receiveShadow
            geometry={nodes.Circle021.geometry}
            material={materials.cup}
          />
          <mesh
            name="Circle021_1"
            castShadow
            receiveShadow
            geometry={nodes.Circle021_1.geometry}
            material={materials.label}
          />
          <mesh
            name="Circle021_2"
            castShadow
            receiveShadow
            geometry={nodes.Circle021_2.geometry}
            material={materials['Material.005']}
          />
        </group>
        <group
          name="Circle013"
          position={[0.277, 2.027, 2.671]}
          rotation={[0.848, -1.063, 1.673]}
          scale={0.057}>
          <mesh
            name="Circle044"
            castShadow
            receiveShadow
            geometry={nodes.Circle044.geometry}
            material={materials.COFFEETOP}
          />
          <mesh
            name="Circle044_1"
            castShadow
            receiveShadow
            geometry={nodes.Circle044_1.geometry}
            material={materials.CoffeeBottom}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/glb/BunaShop.glb')