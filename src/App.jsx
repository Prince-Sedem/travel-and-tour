import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Footer from './components/Footer'
import './App.css'
import FeaturedTours from './components/FeaturedTours'
import Blog from './components/Blog'
import BookingForm from './components/BookingForm'
import GallerySection from './components/GallerySection'
import ScrollToTop from './components/ScrollToTop'
import WhyChooseUs from './components/WhyChooseUs'
import Partners from './components/Partners'
import FAQ from './components/FAQ'
import Testimonials from './components/Testimonials'
import UnderConstruction from './components/UnderConstruction'

function App() {

  
  const [count, setCount] = useState(0)

  return (
    <>
    <UnderConstruction />
    {/* Existing components temporarily disabled */}
    {/* <Navbar />
    <Hero />
    <About />
    <Services />
    <WhyChooseUs /> 
    <FeaturedTours />
    <BookingForm />
    <Blog />
    <GallerySection />
    <Testimonials />
    <Partners />
    <FAQ />
    <ScrollToTop />
    <Footer /> 
    */}
    </>
  )
}

export default App
