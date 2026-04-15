import { motion } from "framer-motion";

const About = () => {
  return (
    <section className="bg-transparent text-white w-full py-20 px-6 md:px-20" id="about">
      <div className="section-divider" aria-hidden="true" />
      <motion.div
        className="max-w-5xl mx-auto flex flex-col items-center text-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.05 }}
      >
        
        <div className="border border-cyan-300/40 bg-cyan-300/10 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-10 text-cyan-200">
          About Me
        </div>
        
        <h2 className="text-3xl md:text-5xl lg:text-5xl font-extrabold italic mb-6 leading-tight">
          I build intelligent products that combine applied machine learning<br className="hidden md:block"/> with reliable full-stack engineering.
        </h2>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-4xl mx-auto mb-16 leading-relaxed">
          I am a Computer Science undergraduate focused on AI and Machine Learning. I ship end-to-end projects from model experimentation to API integration and clean frontend delivery. My recent work includes MediMind, a medical QA platform built with retrieval + transformer-based generation.
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto mb-20 text-center">
          <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-300/40 transition">
            <span className="text-4xl md:text-5xl font-black italic">6+</span>
            <span className="text-lg md:text-xl font-bold italic text-gray-300 mt-2">Projects<br/>Built</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-300/40 transition">
            <span className="text-4xl md:text-5xl font-black italic">200k+</span>
            <span className="text-lg md:text-xl font-bold italic text-gray-300 mt-2">Domain QA<br/>Passages Used</span>
          </div>
          <div className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-cyan-300/40 transition">
            <span className="text-4xl md:text-5xl font-black italic">FastAPI</span>
            <span className="text-lg md:text-xl font-bold italic text-gray-300 mt-2">Production API<br/>Experience</span>
          </div>
        </div>

      </motion.div>
    </section>
  );
};

export default About;
