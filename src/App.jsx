import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Doctors from './components/Doctors'
import Treatments from './components/Treatments'
import Gallery from './components/Gallery'
import Timings from './components/Timings'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Doctors />
        <Treatments />
        <Gallery />
        <Timings />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
