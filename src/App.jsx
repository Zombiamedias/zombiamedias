import React from "react";

import Navbar from "./components/Navbar.jsx";
import Header from "./components/Header.jsx";
import Projects from "./components/Projectssection.jsx";
import Aboutmesection from "./components/Aboutme.jsx";
import Futer from "./components/Contactme.jsx";
import Skills from "./components/Skills.jsx";

const App = () => {
  return (
    <div className="bg-gradient-to-t from-darkViolet from-10% via-softBlue via-66% to-pear to-90% ">
      <Navbar />
      <Header />
      <Projects />
      <Skills/>
      <Aboutmesection />
      <Futer />
    </div>
  );
};

export default App;
