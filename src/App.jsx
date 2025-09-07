import gsap from "gsap"
import Navbar from "./components/Navbar"
import HeroSections from "./sections/HeroSections"
import { ScrollTrigger } from "gsap/all"

const App = () => {
  gsap.registerPlugin(ScrollTrigger)
  return (
    <main>
      <Navbar/>
      <HeroSections/>
      <div className="h-dvh border-red-500"></div>
    </main>
  )
}

export default App