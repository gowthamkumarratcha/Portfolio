import './styles/global.css';

import Navbar   from './components/Navbar/Navbar';
import Home     from './components/Home/Home';
import About    from './components/About/About';
import Skills   from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Contact  from './components/Contact/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;
