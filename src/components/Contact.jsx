import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <footer className="bg-transparent text-white py-20 px-6 md:px-20 relative overflow-hidden" id="contact">
      <div className="section-divider" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(6,182,212,0.12),transparent_40%)]" />
      <motion.div
        className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55, ease: "easeOut", delay: 0.22 }}
      >
        
        {/* Left Side */}
        <div className="w-full md:w-2/3 mb-10 md:mb-0">
          <h2 className="text-4xl sm:text-5xl md:text-8xl font-black italic uppercase tracking-tighter mb-8 leading-none">
            Let&apos;s<br/>Connect
          </h2>
          <p className="text-gray-400 text-lg md:text-xl max-w-lg mb-8">
            Ready to build something meaningful? I am open to internships and collaborative product opportunities.
          </p>

          <div className="inline-flex items-center rounded-full border border-cyan-300/50 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-cyan-200 mb-8">
            Usually responds within 24 hours
          </div>
          
          <div className="flex flex-col space-y-4">
            <a href="mailto:perlamanikanta02@gmail.com" className="flex items-center text-xl md:text-2xl font-bold italic hover:text-cyan-300 transition">
              <FaEnvelope className="mr-4 text-3xl" />
              perlamanikanta02@gmail.com
            </a>
            <a href="tel:+919391340840" className="flex items-center text-xl md:text-2xl font-bold italic hover:text-cyan-300 transition">
              <FaPhone className="mr-4 text-3xl" />
              +91 9391340840
            </a>
            <div className="flex items-center text-xl md:text-2xl font-bold italic text-gray-400">
              <FaMapMarkerAlt className="mr-4 text-3xl" />
              India
            </div>
          </div>
        </div>

        {/* Right Side / Socials */}
        <div className="w-full md:w-1/3 flex flex-col items-start md:items-end space-y-6">
           <a href="https://github.com/ManikantaPerla07" target="_blank" rel="noopener noreferrer" className="border border-white px-8 py-4 rounded-full flex items-center justify-center space-x-3 text-sm font-bold italic uppercase hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition w-full md:w-auto">
             <FaGithub className="text-xl" />
             <span>Github</span>
           </a>
           <a href="https://www.linkedin.com/in/manikanta-perla-cse/" target="_blank" rel="noopener noreferrer" className="border border-white px-8 py-4 rounded-full flex items-center justify-center space-x-3 text-sm font-bold italic uppercase hover:border-cyan-300 hover:bg-cyan-300 hover:text-black transition w-full md:w-auto">
             <FaLinkedin className="text-xl" />
             <span>LinkedIn</span>
           </a>
        </div>
        
      </motion.div>

      <div className="max-w-6xl mx-auto mt-20 pt-8 border-t border-gray-800 text-center md:text-left flex flex-col md:flex-row justify-between text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Perla Manikanta.</p>
        <p>Building intelligent products with strong engineering fundamentals.</p>
      </div>
    </footer>
  );
};

export default Contact;