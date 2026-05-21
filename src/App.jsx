import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Philosophy from './components/Philosophy'
import Destinations from './components/Destinations'
import Experiences from './components/Experiences'
import MembershipCTA from './components/MembershipCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-background text-on-surface font-sans">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Destinations />
        <Experiences />
        <MembershipCTA />
      </main>
      <Footer />
    </div>
  )
}
