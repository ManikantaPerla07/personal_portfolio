import { FaCertificate } from "react-icons/fa";
import { motion } from "framer-motion";

const baseUrl = import.meta.env.BASE_URL;

const certificationItems = [
  {
    title: "OCI AI Foundations Associate",
    issuer: "ORACLE",
    year: "2026",
    description:
      "Built strong foundations in AI concepts, machine learning basics, deep learning, and OCI AI services. Gained practical understanding of real-world AI applications and cloud-based AI deployment.",
    image: `${baseUrl}1.png`,
  },
  {
    title: "OCI Data Platform Foundations",
    issuer: "ORACLE",
    year: "2026",
    description:
      "Learned core data platform concepts including data warehousing, data lakes, ETL processes, and analytics using Oracle Cloud Infrastructure tools.",
    image: `${baseUrl}2.png`,
  },
  {
    title: "Responsive Web Design Certification",
    issuer: "FREECODECAMP",
    year: "2023",
    description:
      "Completed a 300-hour developer certification covering HTML, CSS, responsive design, and real-world project building.",
    image: `${baseUrl}3.png`,
  },
];

const Certification = () => {
  return (
    <section className="bg-transparent text-white py-24 px-6 md:px-20" id="certification">
      <div className="section-divider" aria-hidden="true" />
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
      >
        <div className="flex flex-col items-center mb-14">
          <div className="border border-cyan-300/40 bg-cyan-300/10 rounded-full px-4 py-1 text-xs uppercase tracking-widest mb-6 text-cyan-200 text-center">
            My Credentials
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold italic text-center">Certifications</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {certificationItems.map((item, index) => (
            <article
              key={index}
              className="rounded-2xl overflow-hidden border border-gray-700 bg-gray-900/90 hover:border-cyan-300/40 hover:-translate-y-1 transition duration-300 shadow-xl"
            >
              <div className="h-64 md:h-72 overflow-hidden bg-black/40">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain p-2" />
              </div>
              <div className="p-7 md:p-8">
                <div className="flex items-center gap-3 mb-4 text-gray-300">
                  <FaCertificate className="text-lg" />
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

export default Certification;
