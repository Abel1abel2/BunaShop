import { Router, Routes } from "react-router-dom"
import Hero from "./section/Hero"
import NavBar from "./component/NavBar"
import Features from "./section/Features"
import Service from "./section/Service"
import Process from "./section/Process"
import Product from "./section/Product"
import Footer from "./section/Footer"



function App() {
 
  return (
    <>
     <NavBar/>
     <Hero />
     <Features/>
     <Service />
     <Process/>
     <Product />
     <Footer/>
        
    </>
  )
}

export default App
