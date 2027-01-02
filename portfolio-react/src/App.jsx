import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import About from "./components/About";
import Education from "./components/Education";
import Footer from "./components/Footer";

function App() {
  const [isDark, setIsDark] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    return storedTheme === "dark";
  })

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const projectsData = [
    {
      title: "Sadguru Tailors",
      description: "A full-stack tailoring shop management website.",
      link: "https://sadguru-tailors.onrender.com"
    },
    {
      title: "PassVault",
      description: "A password manager built using React.",
      link: "https://passvaultweb.netlify.app"
    },
    {
      title: "Portfolio",
      description: "My personal portfolio website made for CodeSprint Labs as a part of the internship program.",
      link: "https://harshit-portfolio-codesprint.netlify.app"
    }
  ]
  return (
    <div className={`min-h-screen pt-5 ${isDark ? "dark bg-gray-900 text-white" : "bg-white text-gray-900"}`}>
      <Navbar isDark={isDark} setIsDark={setIsDark} />
      <Hero />
      <About />
      <Skills />
      <Projects projectsData={projectsData} />
      <Education />
      <Contact />
      <Footer />
    </div>
  )
}

export default App