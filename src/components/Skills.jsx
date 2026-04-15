import { motion } from "framer-motion";
import { FaCode, FaTools, FaLightbulb, FaJava, FaHtml5, FaCss3Alt, FaCodeBranch, FaRobot, FaBrain, FaPuzzlePiece, FaHandsHelping, FaSyncAlt, FaTasks, FaComments, FaChartBar } from "react-icons/fa";
import { SiC, SiCplusplus, SiJavascript, SiMysql, SiPython, SiGit, SiGithub, SiNumpy, SiPandas, SiReact } from "react-icons/si";

const Skills = () => {
  const languages = [
    { name: "Python", icon: <SiPython /> },
    { name: "C", icon: <SiC /> },
    { name: "C++", icon: <SiCplusplus /> },
    { name: "Java", icon: <FaJava /> },
    { name: "HTML5/CSS3", icon: <div className="flex leading-none"><FaHtml5/><FaCss3Alt/></div> },
    { name: "JavaScript", icon: <SiJavascript /> },
  ];

  const tools = [
    { name: "Git & GitHub", icon: <div className="flex leading-none"><SiGit /><SiGithub /></div> },
    { name: "VS Code", icon: <FaCode /> },
    { name: "MySQL", icon: <SiMysql /> },
    { name: "Web Dev", icon: <SiReact /> },
    { name: "DSA", icon: <FaCodeBranch /> },
    { name: "NumPy", icon: <SiNumpy /> },
    { name: "Pandas", icon: <SiPandas /> },
    { name: "scikit-learn", icon: <FaChartBar /> },
    { name: "Matplotlib", icon: <FaChartBar /> },
    { name: "Seaborn", icon: <FaChartBar /> },
    { name: "Prompt Eng", icon: <FaRobot /> },
    { name: "AI/ML", icon: <FaBrain /> },
  ];

  const softSkills = [
    { name: "Problem-Solving", icon: <FaPuzzlePiece /> },
    { name: "Teamwork", icon: <FaHandsHelping /> },
    { name: "Adaptability", icon: <FaSyncAlt /> },
    { name: "Project Ownership", icon: <FaTasks /> },
    { name: "Communication", icon: <FaComments /> },
  ];

  return (
    <section className="bg-transparent text-white w-full py-20 px-6 md:px-20" id="skills">
      <div className="section-divider" aria-hidden="true" />
      <motion.div
        className="max-w-5xl mx-auto flex flex-col items-center"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.52, ease: "easeOut", delay: 0.2 }}
      >
        
        <div className="border border-cyan-300/40 bg-cyan-300/10 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-10 text-cyan-200 text-center">
          Expertise & Skills
        </div>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold italic mb-16 text-center">
          What I Do Best
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full max-w-7xl">
          
          {/* Languages */}
          <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-8 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300 group flex flex-col h-full items-start">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-full flex flex-shrink-0 items-center justify-center text-black group-hover:scale-110 transition duration-300">
                <FaCode className="text-xl" />
              </div>
              <h3 className="text-2xl font-bold uppercase italic">Languages</h3>
            </div>
            <div className="flex flex-wrap gap-3 w-full">
              {languages.map((tech, i) => (
                <span key={i} className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-blue-300 font-semibold shadow-sm transition hover:bg-gray-700 hover:border-cyan-300/40 hover:scale-105">
                  <span className="text-lg">{tech.icon}</span>
                  {tech.name}
                </span>
              ))}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-8 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300 group flex flex-col h-full items-start">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-full flex flex-shrink-0 items-center justify-center text-black group-hover:scale-110 transition duration-300">
                <FaTools className="text-xl" />
              </div>
              <h3 className="text-2xl font-bold uppercase italic break-words leading-tight">Tools &<br/>Platforms</h3>
            </div>
            <div className="flex flex-wrap gap-3 w-full">
              {tools.map((tech, i) => (
                <span key={i} className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-green-300 font-semibold shadow-sm transition hover:bg-gray-700 hover:border-cyan-300/40 hover:scale-105">
                  <span className="text-lg">{tech.icon}</span>
                  {tech.name}
                </span>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-gray-900/90 border border-gray-800 rounded-2xl p-8 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300 group flex flex-col h-full items-start">
            <div className="flex items-center space-x-4 mb-8">
              <div className="w-12 h-12 bg-white rounded-full flex flex-shrink-0 items-center justify-center text-black group-hover:scale-110 transition duration-300">
                <FaLightbulb className="text-xl" />
              </div>
              <h3 className="text-2xl font-bold uppercase italic">Soft Skills</h3>
            </div>
            <div className="flex flex-wrap gap-3 w-full">
              {softSkills.map((tech, i) => (
                <span key={i} className="flex items-center gap-2 px-4 py-2 bg-gray-800 border border-gray-700 rounded-xl text-sm text-yellow-300 font-semibold shadow-sm transition hover:bg-gray-700 hover:border-cyan-300/40 hover:scale-105">
                  <span className="text-lg">{tech.icon}</span>
                  {tech.name}
                </span>
              ))}
            </div>
          </div>

        </div>

      </motion.div>
    </section>
  );
};

export default Skills;
