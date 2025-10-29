import React from 'react'
import Hero from '../components/Hero'
import Collections from '../components/Collections'
import Choose from '../components/choose'
import Contact from '../components/Contact'
import Navbar from '../components/Navbar'
import MiddlemanComparison from '../components/MiddlemanComparison'
import SleepWellSection from '../components/SleepWellSection'


const Home = () => {
  return (
    <>
    <Navbar />
     <Hero /> 

     <SleepWellSection />
     <Collections />
     
     <Choose />
     <MiddlemanComparison />
     <Contact />
    </>
  )
}

export default Home
