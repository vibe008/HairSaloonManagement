import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Facilities from './components/Facilities'
import Products from './components/Products'
import Transformations from './components/Transformations'
import Reels from './components/Reels'
import Reviews from './components/Reviews'
import Team from './components/Team'
import Gallery from './components/Gallery'
import Statistics from './components/Statistics'
import Appointment from './components/Appointment'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import { ScrollProgressBar, NoiseOverlay, Blob } from './components/Chrome'
import { WaveDivider, CurveDivider } from './components/Dividers'

export default function App() {
  return (
    <>
      <ScrollProgressBar />
      <NoiseOverlay />
      <Navbar />

      <main>
        <Hero />

        <WaveDivider />
        <About />

        <CurveDivider flip />
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <Blob top="5%" left="-5%" size={380} />
          <Services />
        </div>

        <WaveDivider flip />
        <Facilities />

        <CurveDivider />
        <Products />

        <WaveDivider />
        <Transformations />

        <Reels />

        <CurveDivider flip />
        <Reviews />

        <WaveDivider />
        <Team />

        <Gallery />

        <CurveDivider />
        <Statistics />

        <WaveDivider flip />
        <Appointment />

        <FAQ />
      </main>

      <Footer />
    </>
  )
}
