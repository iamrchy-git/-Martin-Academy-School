import React from 'react'
import { About, Client, Contact, Facilities, Footer, FooterTop, Gallery, Gallery1, HeroSection, Navbar, SchoolAbout, TeacherList } from './Components';





const App = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <About/>
      <Gallery/>
      <Gallery1/>
      <Client/>
      <SchoolAbout/>
      <TeacherList/>
      <Facilities/>
      <FooterTop/>
      <Contact/> 
      <Footer/>

    </div>
  )
}

export default App
