import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Videos from "./components/Videos.jsx";
import Skills from "./components/Skills.jsx";
import AboutMe from "./components/Aboutme.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <div className="bg-gradient-to-t from-darkViolet from-10% via-softBlue via-66% to-pear to-90%">
      <Navbar />
      <main>
        <Hero />
        {/* Experiencia y Videos solo aparecen si su archivo en src/content tiene datos */}
        <Experience />
        <Projects />
        <Videos />
        <Skills />
        <AboutMe />
      </main>
      <Footer />
    </div>
  );
};

export default App;
