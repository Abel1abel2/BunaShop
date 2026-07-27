import React, { useEffect, useRef } from 'react'
import { useGLTF, useAnimations } from '@react-three/drei'
import * as THREE from 'three'
export function BunaModel(props) {
  const group = useRef()
  const { nodes, materials, animations } = useGLTF('/glb/new.glb')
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
          material={materials['Wood 124.001']}
          position={[0.329, 1.93, 2.264]}
          scale={[1.639, 0.027, 0.663]}
        />
        <group name="coffeeLiquid" position={[0.329, 2.09, 2.241]} scale={[0.582, 0.242, 0.565]}>
          <mesh
            name="Cube004"
            castShadow
            receiveShadow
            geometry={nodes.Cube004.geometry}
            material={materials['Material.007']}
          />
          <mesh
            name="Cube004_1"
            castShadow
            receiveShadow
            geometry={nodes.Cube004_1.geometry}
            material={materials['Material.008']}
          />
          <mesh
            name="Cube004_2"
            castShadow
            receiveShadow
            geometry={nodes.Cube004_2.geometry}
            material={materials['Material.009']}
          />
          <mesh
            name="Cube004_3"
            castShadow
            receiveShadow
            geometry={nodes.Cube004_3.geometry}
            material={materials['Material.010']}
          />
        </group>
        <group name="Plane" position={[1.012, 4.223, 3.174]} scale={0}>
          <mesh
            name="Plane001"
            castShadow
            receiveShadow
            geometry={nodes.Plane001.geometry}
            material={materials['front.001']}
          />
          <mesh
            name="Plane001_1"
            castShadow
            receiveShadow
            geometry={nodes.Plane001_1.geometry}
            material={materials['back.001']}
          />
          <mesh
            name="Plane001_2"
            castShadow
            receiveShadow
            geometry={nodes.Plane001_2.geometry}
            material={materials['Material.011']}
          />
        </group>
        <group name="Circle045" position={[-0.411, 3.333, 2.984]} scale={0}>
          <mesh
            name="Circle001"
            castShadow
            receiveShadow
            geometry={nodes.Circle001.geometry}
            material={materials['cup.001']}
          />
          <mesh
            name="Circle001_1"
            castShadow
            receiveShadow
            geometry={nodes.Circle001_1.geometry}
            material={materials['label.001']}
          />
          <mesh
            name="Circle001_2"
            castShadow
            receiveShadow
            geometry={nodes.Circle001_2.geometry}
            material={materials['Material.012']}
          />
        </group>
        <group
          name="Circle013"
          position={[0.277, 2.027, 2.671]}
          rotation={[0.848, -1.063, 1.673]}
          scale={0.057}>
          <mesh
            name="Circle002"
            castShadow
            receiveShadow
            geometry={nodes.Circle002.geometry}
            material={materials['COFFEETOP.001']}
          />
          <mesh
            name="Circle002_1"
            castShadow
            receiveShadow
            geometry={nodes.Circle002_1.geometry}
            material={materials['CoffeeBottom.001']}
          />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/glb/new.glb')