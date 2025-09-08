import gsap from "gsap"
import Navbar from "./components/Navbar"
import HeroSections from "./sections/HeroSections"
import { ScrollTrigger } from "gsap/all"
import MassageSection from "./sections/MassageSection"

const App = () => {
  gsap.registerPlugin(ScrollTrigger)
  return (
    <main>
      <Navbar/>
      <HeroSections/>
      <MassageSection/>
      <div className="h-dvh"></div>
    </main>
  )
}

export default App