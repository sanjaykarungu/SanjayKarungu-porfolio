import {React, useEffect} from 'react'
import Hero from './components/Hero'
import AOS from "aos"
import "aos/dist/aos.css"
import About from './components/About'
import Skills from './components/Skills'
import Project from './components/Project'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  useEffect(()=>{
    AOS.init({
      duration: 800,
      once: true
    })
  },[])
  
  return (
    <main className='bg-gray-900'>
      <Hero/>
      <About/>
      <Skills/>
      <Project/>
      <Contact/>
      <Footer/>
    </main>
  )
}

export default App