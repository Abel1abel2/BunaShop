import {create} from 'zustand'
const useDropDown=create((set)=>{
    return{
    isDropDown:false,
    handleDropDown:()=>{
        set((state)=>({isDropDown:!state.isDropDown}))
    }}
})
export default useDropDown