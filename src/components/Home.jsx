import React, { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";
import { FiFolder, FiFileText } from "react-icons/fi";
import profileImage from "../assets/profile.png";

const baseUrl = import.meta.env.BASE_URL;

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="relative w-full h-screen flex flex-col md:flex-row bg-black overflow-hidden" id="home">
      {/* Absolute top navbar area (Social icons & hamburger) */}
      <div className="absolute top-0 right-0 w-full md:w-1/2 p-6 flex justify-between items-center z-20 pointer-events-none">
        <div className="flex space-x-4 pointer-events-auto">
          <a href="https://github.com/ManikantaPerla07" target="_blank" rel="noreferrer" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
            <FaGithub className="text-xl" />
          </a>
          <a href="https://www.linkedin.com/in/manikanta-perla-cse/" target="_blank" rel="noreferrer" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
            <FaLinkedin className="text-xl" />
          </a>
          <a href="mailto:perlamanikanta02@gmail.com" className="w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
            <FaEnvelope className="text-xl" />
          </a>
        </div>
        
        <button onClick={() => setIsMenuOpen(true)} className="w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition pointer-events-auto">
          <FaBars className="text-xl" />
        </button>
      </div>

      {/* Left side: Profile Image */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full grayscale hover:grayscale-0 transition duration-700 ease-in-out relative">
        <img src={profileImage} alt="Perla Manikanta" className="w-full h-full object-cover" />
      </div>

      {/* Right side: Content Container */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center px-10 md:px-20 relative bg-black">
        {/* Hero text pinned to right-side black panel */}
        <div className="relative z-20 text-left max-w-xl pr-0 md:pr-28">
          <h2 className="text-gray-300 text-xl md:text-3xl font-bold mb-2 tracking-wide" style={{ fontFamily: "Arial, sans-serif" }}>Hi, I'm Manikanta.</h2>
          <h1 className="text-white text-5xl md:text-7xl lg:text-[7rem] font-black italic tracking-tight uppercase leading-[0.9]" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.7)"}}>
            An AI/ML<br/>Engineer
          </h1>
        </div>

      {/* Fullscreen Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black bg-opacity-95 flex flex-col items-center justify-center pointer-events-auto">
          <button onClick={() => setIsMenuOpen(false)} className="absolute top-6 right-6 w-12 h-12 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition">
            <FaTimes className="text-xl" />
          </button>
          <nav className="flex flex-col gap-8 text-2xl md:text-4xl font-bold tracking-widest uppercase italic text-center">
             <a href="#home" onClick={()=>setIsMenuOpen(false)} className="hover:text-gray-400 transition">Home</a>
             <a href="#about" onClick={()=>setIsMenuOpen(false)} className="hover:text-gray-400 transition">About</a>
             <a href="#education" onClick={()=>setIsMenuOpen(false)} className="hover:text-gray-400 transition">Education & Training</a>
             <a href="#portfolio" onClick={()=>setIsMenuOpen(false)} className="hover:text-gray-400 transition">Projects</a>
             <a href="#skills" onClick={()=>setIsMenuOpen(false)} className="hover:text-gray-400 transition">Skills</a>
             <a href="#contact" onClick={()=>setIsMenuOpen(false)} className="hover:text-gray-400 transition">Contact</a>
          </nav>
        </div>
      )}
        {/* Bottom buttons */}
        <div className="absolute bottom-10 left-4 md:left-10 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 z-20 pointer-events-auto">
          <a href="#portfolio" className="border border-white px-6 py-3 rounded-[30px] flex items-center space-x-3 text-sm font-extrabold italic hover:bg-white hover:text-black transition">
            <FiFolder className="text-xl" />
            <span style={{ fontFamily: "Orbitron, sans-serif" }}>View My Projects</span>
          </a>
          <a href={`${baseUrl}Perla_Manikanta's_CV.pdf`} download="Perla_Manikanta_CV.pdf" className="border-2 border-white bg-white text-black px-6 py-3 rounded-[30px] flex items-center space-x-3 text-sm font-extrabold italic hover:bg-transparent hover:text-white transition">
            <FiFileText className="text-xl" />
            <span style={{ fontFamily: "Orbitron, sans-serif" }}>Download CV</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Home;
