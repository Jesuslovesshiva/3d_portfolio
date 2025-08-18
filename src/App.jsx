import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import { LanguageProvider } from './contexts/LanguageContext.jsx';


const App = () => {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <div className='relative z-0 bg-primary'>
          <LanguageSwitcher />
          <div className='bg-hero-pattern bg-cover bg-no-repeat bg-center'>
            <Navbar />
            <Hero />
          </div>
          <About />
          <Experience />
          <Works />
          <Tech />
          <div className='relative z-0'>
            <Contact />
            <StarsCanvas />
          </div>
        </div>
      </LanguageProvider>
    </BrowserRouter>
  );
}
export default App;