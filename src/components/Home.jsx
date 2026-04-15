import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { FiFolder, FiFileText } from "react-icons/fi";
import profileImage from "../assets/profile.jpeg";

const baseUrl = import.meta.env.BASE_URL;

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="relative w-full min-h-screen md:h-screen flex flex-col md:flex-row bg-black overflow-x-hidden" id="home">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.12),transparent_28%)]" />

      {/* Left side: Profile Image */}
      <div className="w-full md:w-[46%] h-[42vh] md:h-full relative">
        <img
          src={profileImage}
          alt="Perla Manikanta"
          className="w-full h-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/45" />
      </div>

      {/* Right side: Content Container */}
      <div className="w-full md:w-[54%] h-auto md:h-full grid grid-rows-[88px_1fr_auto] px-6 sm:px-10 md:px-16 lg:px-20 relative bg-black z-20">
        {/* Fixed top bar for stable alignment */}
        <div className="h-[88px] flex items-center justify-between">
          <div className="flex space-x-4">
            <a href="https://github.com/ManikantaPerla07" target="_blank" rel="noreferrer" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition">
              <FaGithub className="text-xl" />
            </a>
            <a href="https://www.linkedin.com/in/manikanta-perla-cse/" target="_blank" rel="noreferrer" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition">
              <FaLinkedin className="text-xl" />
            </a>
            <a href="mailto:perlamanikanta02@gmail.com" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition">
              <FaEnvelope className="text-xl" />
            </a>
          </div>

          <button onClick={() => setIsMenuOpen(true)} className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition">
            <FaBars className="text-xl" />
          </button>
        </div>

        {/* Hero text block */}
        <div className="flex items-start md:items-center">
          <div className="w-full max-w-[600px] md:pr-14 lg:pr-20 flex flex-col gap-5 py-2">
            <span className="badge self-start inline-flex items-center rounded-full border border-cyan-300/60 bg-cyan-300/10 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
              Open to AI/ML Internships
            </span>
            <h2 className="font-display text-gray-300 text-xl md:text-3xl font-bold tracking-wide">Hi, I&apos;m Manikanta.</h2>
            <h1 className="title min-h-[180px] md:min-h-[220px] text-white text-4xl sm:text-5xl md:text-6xl lg:text-[5.8rem] font-black italic tracking-tight uppercase leading-[0.92]" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.7)"}}>
              An<br /><span className="text-cyan-300">AI/ML</span><br />Engineer
            </h1>
            <p className="description text-gray-400 text-base md:text-lg leading-relaxed max-w-[500px] min-h-[56px]">
              I design and build reliable intelligent products from model experimentation to polished full-stack deployment.
            </p>
            <div className="tags flex flex-wrap items-start content-start gap-2.5 text-xs md:text-sm text-gray-300 min-h-[44px]">
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1">FastAPI + React</span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1">Retrieval + Transformers</span>
              <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1">Production Projects</span>
            </div>
          </div>
        </div>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black bg-opacity-95 flex flex-col items-center justify-center pointer-events-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
              <FaTimes className="text-xl" />
            </button>
            <motion.nav
              className="flex flex-col gap-8 text-2xl md:text-4xl font-bold tracking-widest uppercase italic text-center"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
               <a href="#home" onClick={()=>setIsMenuOpen(false)} className="hover:text-cyan-300 transition">Home</a>
               <a href="#about" onClick={()=>setIsMenuOpen(false)} className="hover:text-cyan-300 transition">About</a>
               <a href="#education" onClick={()=>setIsMenuOpen(false)} className="hover:text-cyan-300 transition">Education & Training</a>
               <a href="#portfolio" onClick={()=>setIsMenuOpen(false)} className="hover:text-cyan-300 transition">Projects</a>
               <a href="#skills" onClick={()=>setIsMenuOpen(false)} className="hover:text-cyan-300 transition">Skills</a>
               <a href="#contact" onClick={()=>setIsMenuOpen(false)} className="hover:text-cyan-300 transition">Contact</a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
        {/* Bottom buttons */}
        <div className="buttons mb-8 md:mb-10 flex flex-col sm:flex-row gap-4 items-start">
          <a href="#portfolio" className="border border-white px-6 py-3 rounded-[30px] flex items-center space-x-3 text-sm font-extrabold italic hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition hover:-translate-y-0.5">
            <FiFolder className="text-xl" />
            <span className="font-tech">View My Projects</span>
          </a>
          <a href={`${baseUrl}Perla_Manikanta's_CV.pdf`} download="Perla_Manikanta_CV.pdf" className="border-2 border-white bg-white text-black px-6 py-3 rounded-[30px] flex items-center space-x-3 text-sm font-extrabold italic hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition hover:-translate-y-0.5">
            <FiFileText className="text-xl" />
            <span className="font-tech">Download CV</span>
          </a>
        </div>

        <a href="#about" className="hidden md:flex absolute bottom-6 right-8 items-center gap-2 text-xs tracking-[0.16em] uppercase text-gray-400 hover:text-cyan-300 transition">
          Scroll
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <FaChevronDown className="text-[10px]" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}

export default Home;
