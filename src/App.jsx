import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import AboutMe from "./components/Aboutme.jsx";
import Footer from "./components/Footer.jsx";

const App = () => {
  return (
    <div className="bg-gradient-to-t from-darkViolet from-10% via-softBlue via-66% to-pear to-90%">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <AboutMe />
      </main>
      <Footer />
    </div>
  );
};

export default App;
