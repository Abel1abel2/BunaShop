import React from 'react'
import { icons } from '../assets'
const BeanIcon = () => {
    const posX=[25,200,350,330,160,5]
    const posY=[100,90,220,360,450,310]
    const rotation=[-80,20,10,100,-1,-80]
  return (
    <>
    { 
        Array.from({length:6},(_,index)=>(
            <div  key={index}>
            <img style={{left:posX[index],top:posY[index],transform:`rotate(${rotation[index]}deg)`}}  className='lg:block  lg:absolute hidden opacity-30    w-25 h-27 ' src={icons.bean}  alt='no image'/>
            </div>
        ))
    }
    </>
  )
}

export default BeanIcon
