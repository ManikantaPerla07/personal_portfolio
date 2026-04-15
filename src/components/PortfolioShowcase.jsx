import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { FiTarget } from "react-icons/fi";

const baseUrl = import.meta.env.BASE_URL;

const projects = [
  {
    title: "MediMind",
    description: "Full-stack medical question answering system with intelligent routing for 8 query types, using BERT extraction and Flan-T5 refinement over MedQuAD corpus with 200k+ medical Q&A pairs.",
    tags: ["React", "FastAPI", "BERT", "Transformers"],
    metric: "Hybrid retrieval + generation pipeline",
    image: `${baseUrl}MediMind.png`,
    liveLink: "https://medimind-nu.vercel.app/",
    codeLink: "https://github.com/ManikantaPerla07/MediMind-medical-QA-system",
  },
  {
    title: "CareerAI",
    description: "A machine learning based web application predicting career paths based on user skills and interests. Built with Python, Flask, and scikit-learn.",
    tags: ["Machine Learning", "Python", "Flask"],
    metric: "End-to-end prediction workflow",
    image: `${baseUrl}career-ai.png`,
    liveLink: "https://career-ai-wefq.onrender.com/",
    codeLink: "https://github.com/ManikantaPerla07/Career-ai",
  },
  {
    title: "DiabetesCare",
    description: "Deep learning model designed for early diabetes risk assessment using Python, TensorFlow, Keras, and Flask framework.",
    tags: ["Deep Learning", "TensorFlow", "Keras"],
    metric: "Medical risk prediction prototype",
    image: `${baseUrl}Diabetes.png`,
    liveLink: "https://manikantaperla-diabatescare.hf.space/",
    codeLink: "https://github.com/ManikantaPerla07/DiabatesCare",
  },
  {
    title: "Zerodha",
    description: "A full-stack trading dashboard clone replicating core features of Zerodha using JavaScript, Node.js, and HTML5/CSS3.",
    tags: ["Full-Stack", "JavaScript", "Node.js"],
    metric: "Trading dashboard UX replication",
    image: `${baseUrl}zerodha.png`,
    liveLink: "https://zeroodha.onrender.com/",
    codeLink: "https://github.com/ManikantaPerla07/Zerodha",
  },
];

const PortfolioShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % projects.length);
      if (event.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNext = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const handlePrev = () => setCurrentIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section className="text-white py-24 px-6 md:px-20 overflow-hidden" id="portfolio">

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="border border-cyan-300/40 bg-cyan-300/10 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-6 text-cyan-200 inline-block">
          My Projects
        </div>
        <h2 className="text-4xl md:text-5xl font-extrabold italic">
          Selected Works
        </h2>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center min-h-[560px]">

        {/* LEFT SIDE */}
        <div className="flex flex-col h-[520px]">

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              layout={false}
              className="flex flex-col h-full justify-between"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.3 }}
            >

              {/* TOP CONTENT */}
              <div>
                <FiTarget className="text-3xl text-gray-500 mb-6" />

                {/* FIXED TITLE HEIGHT */}
                <div className="h-[120px] flex items-start">
                  <div className="w-full grid grid-cols-[1fr_auto] items-start gap-4">
                    <h2 className="min-w-0 text-4xl sm:text-5xl md:text-6xl font-extrabold italic uppercase leading-[1.05]">
                      <span className="line-clamp-2 break-words">
                        {projects[currentIndex].title}
                      </span>
                    </h2>

                    <a
                      href={projects[currentIndex].liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xl text-gray-400 mt-2 shrink-0 hover:text-white"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>

                {/* FIXED DESCRIPTION */}
                <p className="text-gray-400 text-lg leading-relaxed line-clamp-3 h-[84px] mb-6">
                  {projects[currentIndex].description}
                </p>

                {/* METRIC */}
                <div className="mb-6 inline-block rounded-full border border-cyan-300/50 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-widest text-cyan-200">
                  {projects[currentIndex].metric}
                </div>

                {/* FIXED TAGS */}
                <div className="flex flex-wrap gap-3 h-[50px] overflow-hidden">
                  {projects[currentIndex].tags.map((tag, i) => (
                    <span key={i} className="px-5 py-2 border border-gray-600 rounded-full text-sm text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* BOTTOM (LOCKED) */}
              <div className="pt-6">

                <div className="flex gap-4 mb-8">
                  <a href={projects[currentIndex].liveLink} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 border border-white px-6 py-3 rounded-full text-sm font-bold uppercase hover:bg-cyan-300 hover:text-black">
                    <FaExternalLinkAlt /> Live Demo
                  </a>

                  <a href={projects[currentIndex].codeLink} target="_blank" rel="noreferrer"
                    className="flex items-center gap-2 border border-gray-600 px-6 py-3 rounded-full text-sm font-bold uppercase text-gray-300 hover:border-cyan-300 hover:text-cyan-200">
                    <FaGithub /> Code
                  </a>
                </div>

                <div className="flex gap-4 mb-6">
                  <button onClick={handlePrev} className="w-14 h-14 border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-cyan-300">
                    <FaArrowLeft />
                  </button>
                  <button onClick={handleNext} className="w-14 h-14 border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-cyan-300">
                    <FaArrowRight />
                  </button>
                </div>

                <div className="flex gap-2">
                  {projects.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIndex(i)}
                      className={`h-2.5 rounded-full transition-all ${i === currentIndex ? 'w-10 bg-cyan-300' : 'w-2.5 bg-gray-600'}`}
                    />
                  ))}
                </div>

              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT SIDE */}
        <div className="relative h-[420px] flex items-center justify-end">
          {projects.map((project, index) => {
            let stackIndex = index - currentIndex;
            if (stackIndex < 0) stackIndex += projects.length;

            return (
              <motion.div
                key={index}
                className="absolute w-full max-w-[520px] h-[360px] rounded-xl overflow-hidden border border-gray-700"
                style={{
                  zIndex: 40 - stackIndex * 10,
                  left: stackIndex * 40,
                  scale: 1 - stackIndex * 0.08,
                  opacity: stackIndex > 3 ? 0 : 1
                }}
                transition={{ duration: 0.5 }}
                onClick={() => setCurrentIndex(index)}
              >
                <img src={project.image} alt="" className="w-full h-full object-cover" />
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default PortfolioShowcase;