import { FaAward } from "react-icons/fa";
import { motion } from "framer-motion";

const baseUrl = import.meta.env.BASE_URL;

const certificateItems = [
  {
    title: "Computer Communications",
    issuer: "COURSERA",
    year: "2024",
    description:
      "Completed a specialization covering networking fundamentals, TCP/IP, packet switching, and network architecture.",
    image: `${baseUrl}4.png`,
  },
  {
    title: "Generative AI Mastermind",
    issuer: "OUTSKILL",
    year: "2025",
    description:
      "Learned core generative AI concepts, prompt engineering, and practical applications of AI tools.",
    image: `${baseUrl}5.png`,
  },
  {
    title: "ChatGPT AI Essentials",
    issuer: "UDEMY",
    year: "2025",
    description:
      "Gained foundational knowledge of ChatGPT, prompt usage, and AI tools for productivity and automation.",
    image: `${baseUrl}6.png`,
  },
];

const Certificate = () => {
  return (
    <section className="bg-transparent text-white py-24 px-6 md:px-20" id="certificate">
      <div className="section-divider" aria-hidden="true" />
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.12 }}
      >
        <div className="flex flex-col items-center mb-14">
          <div className="border border-cyan-300/40 bg-cyan-300/10 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-6 text-cyan-200 text-center">
            Achievements
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold italic text-center">Achievements</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {certificateItems.map((item, index) => (
            <article
              key={index}
              className="rounded-2xl overflow-hidden border border-gray-700 bg-gray-900/90 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300 shadow-xl"
            >
              <div className="h-64 md:h-72 overflow-hidden bg-black/40">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain p-2" />
              </div>
              <div className="p-7 md:p-8">
                <div className="flex items-center gap-3 mb-4 text-gray-300">
                  <FaAward className="text-lg" />
                  <p className="text-xs uppercase tracking-widest">
                    {item.issuer} | {item.year}
                  </p>
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certificate;
