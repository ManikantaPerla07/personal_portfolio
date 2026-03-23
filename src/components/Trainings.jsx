import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import { FiAward } from "react-icons/fi";

const trainings = [
  {
    title: "Advanced Python for ML & AI",
    issuingOrg: "CSE Pathshala",
    date: "2025",
    description: "Completed 35+ hours of intensive training in Python, machine learning fundamentals, and data preprocessing. Built practical models using Pandas, scikit-learn, and Matplotlib while applying model evaluation and feature engineering techniques.",
    tags: ["Python", "Machine Learning", "Data Preprocessing", "Pandas", "Scikit-Learn"],
    image: "/training.png",
    certificateLink: "#",
  }
];

const Trainings = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % trainings.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + trainings.length) % trainings.length);
  };

  return (
    <section className="bg-black text-white py-24 px-6 md:px-20 overflow-hidden" id="trainings">
      <div className="max-w-7xl mx-auto flex flex-col items-center mb-16">
        <div className="border border-gray-600 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-6 text-gray-400 text-center">
          My Learning
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-5xl font-extrabold italic text-center">
          Trainings & Certifications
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
                <FiAward className="text-3xl text-gray-500 mb-6" />
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold italic uppercase tracking-tight flex items-center gap-4">
                  {trainings[currentIndex].title}
                  {trainings[currentIndex].certificateLink !== "#" && (
                     <a href={trainings[currentIndex].certificateLink} target="_blank" rel="noreferrer" className="text-2xl text-gray-400 hover:text-white transition">
                        <FaExternalLinkAlt />
                     </a>
                  )}
                </h2>
                <p className="text-xl text-gray-300 mt-4 italic">
                  {trainings[currentIndex].issuingOrg} • {trainings[currentIndex].date}
                </p>
              </div>
              
              <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8 min-h-[120px]">
                {trainings[currentIndex].description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-4 mb-10">
                {trainings[currentIndex].tags.map((tag, i) => (
                  <span key={i} className="px-5 py-2 border border-gray-600 rounded-full text-sm text-gray-300 font-semibold tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          {trainings.length > 1 && (
             <div className="flex items-center gap-4">
               <button onClick={handlePrev} className="w-14 h-14 border-2 border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white hover:bg-gray-800 transition">
                 <FaArrowLeft className="text-xl" />
               </button>
               <button onClick={handleNext} className="w-14 h-14 border-2 border-gray-600 rounded-full flex items-center justify-center text-gray-400 hover:border-white hover:text-white hover:bg-gray-800 transition">
                 <FaArrowRight className="text-xl" />
               </button>
             </div>
          )}
        </div>

        {/* Right Side: Certificate Card */}
        <div className="w-full lg:w-1/2 mt-10 lg:mt-0">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="w-full max-w-[550px] mx-auto aspect-[4/3] shadow-2xl rounded-xl overflow-hidden border border-gray-700 bg-gray-900 flex flex-col hover:border-gray-400 transition-colors"
          >
            <div className="h-12 bg-black flex items-center px-4 border-b border-gray-800">
              <span className="text-sm text-gray-300 font-bold flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black font-black text-[10px]">
                  {trainings[currentIndex].title.charAt(0)}
                </span>
                Certificate
              </span>
            </div>

            <div className="flex-1 overflow-hidden relative">
              <img src={trainings[currentIndex].image} alt={trainings[currentIndex].title} className="w-full h-full object-cover opacity-90" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Trainings;
