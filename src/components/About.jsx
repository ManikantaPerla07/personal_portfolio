import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaPython, FaJava } from "react-icons/fa";
import { SiJavascript, SiTensorflow, SiCplusplus, SiMysql, SiFlask } from "react-icons/si";

const About = () => {
  return (
    <section className="bg-black text-white w-full py-20 px-6 md:px-20" id="about">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center">
        
        <div className="border border-gray-600 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-10 text-gray-400">
          About Me
        </div>
        
        <h2 className="text-3xl md:text-5xl lg:text-5xl font-extrabold italic mb-6 leading-tight">
          I build intelligent applications that combine machine learning<br className="hidden md:block"/> with scalable backend systems.
        </h2>
        
        <p className="text-gray-400 text-lg md:text-xl max-w-4xl mx-auto mb-16 leading-relaxed">
          I’m a Computer Science undergraduate specializing in AI and Machine Learning. My projects range from an AI-powered Career Guidance System to a Diabetes Risk Prediction model using TensorFlow, and a full-stack trading dashboard clone. Currently seeking internships in AI/ML and Software Development.
        </p>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full max-w-4xl mx-auto mb-20 text-center">
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-black italic">4+</span>
            <span className="text-lg md:text-xl font-bold italic text-gray-300 mt-2">Projects<br/>Built</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-black italic">AI/ML</span>
            <span className="text-lg md:text-xl font-bold italic text-gray-300 mt-2">Core<br/>Focus</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-4xl md:text-5xl font-black italic">1M+</span>
            <span className="text-lg md:text-xl font-bold italic text-gray-300 mt-2">Lines of<br/>Code</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
