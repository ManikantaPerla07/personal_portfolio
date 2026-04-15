import Home from './components/Home';
import CustomCursor from './components/CustomCursor';
import About from './components/About';
import Education from './components/Education';
import Certification from './components/Certification';
import Certificate from './components/Certificate';
import PortfolioShowcase from './components/PortfolioShowcase';
import Skills from './components/Skills';
import Contact from './components/Contact';

const App = () => {
  return (
    <div className="min-h-screen bg-transparent text-zinc-100 selection:bg-cyan-300 selection:text-black">
      <CustomCursor />
      <Home />
      <About />
      <Education />
      <Certification />
      <Certificate />
      <PortfolioShowcase />
      <Skills />
      <Contact />
    </div>
  );
};

export default App;