import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { education } from "../data/portfolioData";

const Education = () => {
  return (
    <section id="education" className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        Education
      </motion.h2>
      <p className="section-subtitle">My academic background</p>

      <div className="max-w-3xl mx-auto">
        {education.map((edu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="card p-6 flex items-start gap-4"
          >
            <div className="p-3 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 flex-shrink-0">
              <FiBookOpen size={22} />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
                {edu.degree}
              </h3>
              <p className="text-primary-600 dark:text-primary-400 font-medium">
                {edu.institution}
              </p>
              <p className="text-sm text-gray-400 mt-1">
                {edu.duration} {edu.score && `· ${edu.score}`}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;
