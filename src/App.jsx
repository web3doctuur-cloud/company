import Nav from './components/layout/Nav';
import Home from './components/sections/Home';
import Intro from './components/sections/Intro';
import About from './components/sections/About';
import Service from './components/sections/Service';
import Project from './components/sections/Project';
import Reviews from './components/sections/Reviews';
import Collab from './components/sections/Collab'; // Assuming you kept Collab or renamed it
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main>
       
        <Home />
        <Intro />
        <About />
        <Service />
        <Project />
        <Reviews />
        <Collab />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;