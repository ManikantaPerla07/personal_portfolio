import { FaGraduationCap, FaCertificate, FaSchool } from "react-icons/fa";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <section className="bg-transparent text-white w-full py-20 px-6 md:px-20" id="education">
      <div className="section-divider" aria-hidden="true" />
      <motion.div
        className="max-w-5xl mx-auto flex flex-col items-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.08 }}
      >
        
        <div className="border border-cyan-300/40 bg-cyan-300/10 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-10 text-cyan-200 text-center">
          Education & Training
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold italic mb-16 text-center">
          Training
        </h2>

        {/* Training Stacked Style Layout */}
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 w-full mb-12">
          
          {/* Left Side: Details */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <div className="mb-6">
              <FaCertificate className="text-3xl text-gray-500 mb-6" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold italic uppercase tracking-tight flex items-center gap-4">
                Advanced Python for ML & AI
              </h2>
            </div>
            
            <p className="text-blue-400 font-bold mb-4 text-sm uppercase tracking-widest">
              CSE Pathshala <span className="text-gray-500 ml-2">| 2025</span>
            </p>

            <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-8">
              Completed 35+ hours of intensive training in Python, machine learning fundamentals, and data preprocessing. Built practical models using Pandas, scikit-learn, and Matplotlib while applying model evaluation and feature engineering techniques.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-4">
              <span className="px-5 py-2 border border-gray-600 rounded-full text-sm text-gray-300 font-semibold tracking-wide">
                Python
              </span>
              <span className="px-5 py-2 border border-gray-600 rounded-full text-sm text-gray-300 font-semibold tracking-wide">
                Machine Learning
              </span>
              <span className="px-5 py-2 border border-gray-600 rounded-full text-sm text-gray-300 font-semibold tracking-wide">
                Data Science
              </span>
            </div>
          </div>

          {/* Right Side: Certificate Card */}
          <div className="w-full lg:w-1/2 relative h-[300px] md:h-[400px] mt-10 lg:mt-0 perspective-1000">
             <div className="absolute top-0 right-0 w-full max-w-[550px] aspect-[4/3] shadow-2xl rounded-xl overflow-hidden border border-gray-700 bg-gray-900 flex flex-col hover:border-gray-400 transition-colors z-40">
               {/* Card Header */}
               <div className="h-12 bg-black flex items-center px-4 border-b border-gray-800">
                 <span className="text-sm text-gray-300 font-bold flex items-center gap-3">
                   <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black font-black text-[10px]">A</span>
                   Advanced Python Certificate
                 </span>
               </div>
               {/* Card Image */}
               <div className="flex-1 overflow-hidden relative">
                 <img src="./training.png" alt="Advanced Python Certificate" className="w-full h-full object-cover opacity-90" />
               </div>
             </div>
          </div>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold italic mb-16 text-center mt-16">
          Education
        </h2>

        {/* Education Timeline Container */}
        <div className="relative border-l border-gray-700 pl-6 md:pl-10 ml-4 md:ml-0 space-y-12 w-full max-w-4xl mb-24">

          {/* Item: B.Tech */}
          <div className="relative group">
            <div className="absolute -left-10 md:-left-[54px] top-1 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black shadow-[0_0_15px_rgba(255,255,255,0.5)] group-hover:scale-110 transition duration-300">
              <FaGraduationCap className="text-sm md:text-lg" />
            </div>
            <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-xl md:text-2xl font-bold">Bachelor of Technology (CSE)</h3>
                <span className="text-gray-500 text-sm font-semibold mt-2 md:mt-0 tracking-wider">PRESENT</span>
              </div>
              <p className="text-blue-400 font-semibold mb-4 text-sm uppercase tracking-wide">Lovely Professional University</p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Pursuing Computer Science and Engineering with a specialized focus on Artificial Intelligence and Machine Learning.
              </p>
            </div>
          </div>

          {/* Item: Intermediate */}
          <div className="relative group">
            <div className="absolute -left-10 md:-left-[54px] top-1 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black shadow-[0_0_15px_rgba(255,255,255,0.5)] group-hover:scale-110 transition duration-300">
              <FaSchool className="text-sm md:text-lg" />
            </div>
            <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-xl md:text-2xl font-bold">Intermediate (PCM)</h3>
                <span className="text-gray-500 text-sm font-semibold mt-2 md:mt-0 tracking-wider">2023</span>
              </div>
              <p className="text-blue-400 font-semibold mb-4 text-sm uppercase tracking-wide">Sri Chaitanya Junior College</p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Completed with 95.3% in the PCM stream (Physics, Chemistry, Mathematics).
              </p>
            </div>
          </div>

          {/* Item: Matriculation */}
          <div className="relative group">
            <div className="absolute -left-10 md:-left-[54px] top-1 w-8 h-8 md:w-10 md:h-10 bg-white rounded-full flex items-center justify-center text-black shadow-[0_0_15px_rgba(255,255,255,0.5)] group-hover:scale-110 transition duration-300">
              <FaSchool className="text-sm md:text-lg" />
            </div>
            <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-6 md:p-8 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                <h3 className="text-xl md:text-2xl font-bold">Matriculation</h3>
                <span className="text-gray-500 text-sm font-semibold mt-2 md:mt-0 tracking-wider">2021</span>
              </div>
              <p className="text-blue-400 font-semibold mb-4 text-sm uppercase tracking-wide">Sri Chaitanya School</p>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                Completed secondary education with a perfect 10 CGPA, demonstrating strong academic consistency.
              </p>
            </div>
          </div>

        </div>

      </motion.div>
    </section>
  );
};

export default Education;
