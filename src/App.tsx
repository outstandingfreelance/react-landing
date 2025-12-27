import './App.css'
import { SectionHero } from './components/SectionHero/SectionHero';
import { SectionManagement } from './components/SectionManagement';
import { SectionTogether } from './components/SectionTogether';
import { SectionUse } from './components/SectionUse/SectionUse';
import { SectionCustomise } from './components/SectionCustomise';
import { SectionPricings } from './components/SectionPricings/SectionPricings';
import { SectionEverywhere } from './components/SectionEverywhere';
import { SectionPrivacy } from './components/SectionPrivacy/SectionPrivacy';
import { SectionSponsors } from './components/SectionSponsors/SectionSponsors';
import { SectionApps } from './components/SectionApps/SectionApps';
import { SectionTestimonial } from './components/SectionTestimonial';
import { SectionCTA } from './components/SectionCTA/SectionCTA';
import { Header } from "./components/Header/Header";
import { Footer } from './components/Footer/Footer';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';



function App() {

  return (
    <I18nextProvider i18n={i18n}>
      <Header />
      <SectionHero />
      <SectionManagement />
      <SectionTogether />
      <SectionUse />
      <SectionCustomise />
      <SectionPricings />
      <SectionEverywhere />
      <SectionPrivacy />
      <SectionSponsors />
      <SectionApps />
      <SectionTestimonial />
      <SectionCTA />
      <Footer />
    </I18nextProvider>
  )
}

export default App
