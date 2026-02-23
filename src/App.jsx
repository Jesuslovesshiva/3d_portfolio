import { BrowserRouter, Routes, Route } from "react-router-dom";

import { About, Contact, Experience, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import LanguageSwitcher from "./components/LanguageSwitcher.jsx";
import { LanguageProvider } from './contexts/LanguageContext.jsx';
import WeddingApp from "./components/wedding/WeddingApp";

const Portfolio = () => (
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
);

const App = () => {
  return (
    <BrowserRouter basename="/3d_portfolio">
      <LanguageProvider>
        <Routes>
          <Route path="/wedding/*" element={<WeddingApp />} />
          <Route path="/*" element={<Portfolio />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
export default App;