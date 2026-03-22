import Contact from "../components/portfolio/Contact";
import Experience from "../components/portfolio/Experiences";
import Hero from "../components/portfolio/Hero";
import Projects from "../components/portfolio/Projects";
import Skills from "../components/portfolio/Skills";
import Navbar from "../components/portfolio/Navbar";

const PortfolioPage = () => {
  return (
    <>
      <Navbar />

      <div className="relative min-h-screen bg-black text-white overflow-hidden">
        {/* 🌌 Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-[#0a0f2c] to-black" />

        {/* ✨ Stars layer */}
        <div className="absolute inset-0 stars" />

        {/* CONTENT */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 space-y-20">
          <Hero />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </div>
      </div>
    </>
  );
};

export default PortfolioPage;
