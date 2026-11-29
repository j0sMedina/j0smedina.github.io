import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './hooks/useLanguage.jsx'
import { WeatherProvider } from './hooks/useWeather.jsx'
import RainLayer from './components/RainLayer.jsx'
import WindLayer from './components/WindLayer.jsx'
import Textures from './components/Textures.jsx'
import SkyLight from './components/SkyLight.jsx'
import Header from './components/Header.jsx'
import SkipLink from './components/SkipLink.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import ProjectSection from './components/ProjectSection.jsx'
import Services from './components/Services.jsx'
import Contact from './components/Contact.jsx'
import { ContactDialogProvider } from './components/ContactDialog.jsx'
import { PrivacyDialogProvider } from './components/PrivacyDialog.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <WeatherProvider>
      {/* reducedMotion="user": Framer Motion turns off transforms when the OS asks for less motion */}
      <MotionConfig reducedMotion="user">
        <PrivacyDialogProvider>
        <ContactDialogProvider>
        <Textures />
        <SkyLight />
        <RainLayer />
        <WindLayer />
        <SkipLink />
        <Header />
        <main id="contenido" tabIndex={-1}>
          <Hero />
          <About />
          <ProjectSection />
          <Services />
          <Contact />
        </main>
        </ContactDialogProvider>
        </PrivacyDialogProvider>
      </MotionConfig>
      </WeatherProvider>
    </LanguageProvider>
  )
}
