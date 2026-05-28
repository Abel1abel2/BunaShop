
import {links} from '../constant/index.js'
import { icons } from '../assets/index.js'
import { useMediaQuery } from 'react-responsive'
import useDropDown from './context/store.js'
const NavBar = () => {
  const isMobile=useMediaQuery({query:'(max-width:1024px)'})
  
  const setDropDown=useDropDown(state=>state.handleDropDown)
  return (
    <div className='w-full  md:px-10 px-10 h-20  fixed overflow-hidden flex items-center justify-center z-100   '>
      
      <div className='md:w-[60%]   w-[85%] text-[24px] h-13 rounded-full bg-black   z-50   flex items-center justify-around '>
       
      {/* web  icon or home */}
      <div className='w-40  z-10  flex group cursor-pointer '>
        <img src={icons.cup} className='w-8 h-8 group-hover:animate-[anim_1.5s_linear_infinite] transition-transform group-hover:scale-120 duration-300 ' />
        <h1 className='playball text-white transition-all group-hover:ml-5 group-hover:scale-120 duration-300'>Buna<span className='text-[#FCCF6E]'>Shop</span></h1>
   
      </div>
      
     
      {/* links */}
      <div className='flex   -ml-10 items-center gap-10'>
      {
        isMobile?'': links.map((item)=>(
          <div key={item.name} className='group cursor-pointer flex flex-col'>
          <p className='poppins text-white z-100' key={item.name}>{item.name}</p>
          <span className=' relative w-0 h-0.5 transition-all group-hover:w-full bg-white rounded-lg duration-300'></span>
          </div>
        ))
        
      }
        {
        isMobile?<img onClick={setDropDown}  src={icons.menu} className='w-8 h-8 cursor-pointer ml-[85%] ' />:''
      }
      
    
      </div>
    </div>
      </div>

  )
}

export default NavBar
