import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FiTarget } from "react-icons/fi";

const baseUrl = import.meta.env.BASE_URL;

const projects = [
  {
    title: "Career Guidance AI System",
    description: "A machine learning based web application predicting career paths based on user skills and interests. Built with Python, Flask, and scikit-learn.",
    tags: ["Machine Learning", "Python", "Flask"],
    image: `${baseUrl}career-ai.png`,
    liveLink: "https://manikantaperla07.github.io/AI-Career-Guidance-System/",
    codeLink: "https://github.com/ManikantaPerla07/AI-Career-Guidance-System",
  },
  {
    title: "Zerodha Clone",
    description: "A full-stack trading dashboard clone replicating core features of Zerodha using JavaScript, Node.js, and HTML5/CSS3.",
    tags: ["Full-Stack", "JavaScript", "Node.js"],
    image: `${baseUrl}zerodha.png`,
    liveLink: "https://github.com/ManikantaPerla07/Zerodha",
    codeLink: "https://github.com/ManikantaPerla07/Zerodha",
  },
  {
    title: "Diabetes Risk System",
    description: "Deep learning model designed for early diabetes risk assessment using Python, TensorFlow, Keras, and Flask framework.",
    tags: ["Deep Learning", "TensorFlow", "Keras"],
    image: `${baseUrl}Diabetes.png`,
    liveLink: "https://manikantaperla07.github.io/healthcare/",
    codeLink: "https://github.com/ManikantaPerla07/healthcare",
  },
];

const PortfolioShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % projects.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section className="bg-black text-white py-24 px-6 md:px-20 overflow-hidden" id="portfolio">
      <div className="max-w-7xl mx-auto flex flex-col items-center mb-16">
        <div className="border border-gray-600 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-6 text-gray-400 text-center">
          My Projects
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-5xl font-extrabold italic text-center">
          Selected Works
        </h2>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Side: Details */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <FiTarget className="text-3xl text-gray-500 mb-6" />
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold italic uppercase tracking-tight flex items-center gap-4">
                  {projects[currentIndex].title}
                  {projects[currentIndex].liveLink !== "#" && (
                     <a href={projects[currentIndex].liveLink} target="_blank" rel="noreferrer" className="text-2xl text-gray-400 hover:text-white transition">
                        <FaExternalLinkAlt />
                     </a>
                  )}
                </h2>
              </div>
              
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 min-h-[120px]">
                {projects[currentIndex].description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-4 mb-10">
                {projects[currentIndex].tags.map((tag, i) => (
                  <span key={i} className="px-5 py-2 border border-gray-600 rounded-full text-sm text-gray-300 font-semibold tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons: Live & Code */}
              <div className="flex items-center gap-4 mb-12">
                 {projects[currentIndex].liveLink !== "#" && (
                   <a href={projects[currentIndex].liveLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white px-6 py-3 rounded-full text-sm font-bold uppercase transition hover:bg-white hover:text-black">
                     <FaExternalLinkAlt className="text-lg" /> Live Demo
                   </a>
                 )}
                 <a href={projects[currentIndex].codeLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-gray-600 text-gray-300 px-6 py-3 rounded-full text-sm font-bold uppercase transition hover:border-white hover:text-white">
                   <FaGithub className="text-xl" /> View Code
                 </a>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-4">
            <button onClick={handlePrev} className="w-14 h-14 border-2 border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white hover:bg-gray-800 transition">
              <FaArrowLeft className="text-xl" />
            </button>
            <button onClick={handleNext} className="w-14 h-14 border-2 border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white hover:bg-gray-800 transition">
              <FaArrowRight className="text-xl" />
            </button>
          </div>
        </div>

        {/* Right Side: Stacked Cards */}
        <div className="w-full lg:w-1/2 relative h-[400px] md:h-[500px] mt-10 lg:mt-0 perspective-1000">
           {projects.map((project, index) => {
              let stackIndex = index - currentIndex;
              if (stackIndex < 0) stackIndex += projects.length;

              const zIndex = 40 - stackIndex * 10;
              const topOffset = stackIndex * 40; 
              const leftOffset = stackIndex * 40; 
              const scale = 1 - stackIndex * 0.08; 
              const opacity = stackIndex > 2 ? 0 : 1; 

              return (
                 <motion.div
                   key={index}
                   className="absolute top-0 right-0 w-full max-w-[550px] aspect-[4/3] shadow-2xl rounded-xl overflow-hidden cursor-pointer border border-gray-700 bg-gray-900 flex flex-col hover:border-gray-400 transition-colors"
                   style={{ zIndex, originX: 0, originY: 0 }}
                   animate={{ 
                     top: `${topOffset}px`, 
                     left: `${leftOffset}px`, 
                     scale: scale,
                     opacity: opacity,
                   }}
                   transition={{ duration: 0.5, ease: "easeInOut" }}
                   onClick={() => setCurrentIndex(index)}
                 >
                   {/* Card Header (like browser tab) */}
                   <div className="h-12 bg-black flex items-center px-4 border-b border-gray-800">
                     <span className="text-sm text-gray-300 font-bold flex items-center gap-3">
                       <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black font-black text-[10px]">{project.title.charAt(0)}</span>
                       {project.title}
                     </span>
                   </div>
                   {/* Card Image */}
                   <div className="flex-1 overflow-hidden relative">
                     <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-80" />
                     {/* Overlay to darken background cards slightly */}
                     {stackIndex > 0 && <div className="absolute inset-0 bg-black bg-opacity-40" />}
                   </div>
                 </motion.div>
              );
           })}
        </div>

      </div>
    </section>
  );
};

export default PortfolioShowcase;