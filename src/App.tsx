import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import GlobalReach from './components/sections/GlobalReach'
import FeeFree from './components/sections/FeeFree'
import ShowcaseTalents from './components/sections/ShowcaseTalents'
import CommonQuestions from './components/sections/CommonQuestions'
import SignUpAd from './components/sections/SignUpAd'
import Pricing from './components/sections/Pricing'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-white font-sans">
      <div className="relative z-10 bg-[url('/HERO_BG.png')] bg-cover bg-bottom bg-no-repeat text-text-white w-full pb-48 md:pb-64 lg:pb-[24rem]">
        <Navbar />
        <Hero />
      </div>
      <GlobalReach />
      <FeeFree />
      <ShowcaseTalents />
      <SignUpAd />
      <CommonQuestions />
      <Pricing />
      <Footer />
      <ScrollToTop />
    </div>
  )
}

export default App
