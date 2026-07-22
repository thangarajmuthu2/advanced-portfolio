import { motion } from "framer-motion";
import { FiAward, FiStar } from "react-icons/fi";
import { certifications, achievements } from "../data/portfolioData";

const Certificates = () => {
  return (
    <section
      id="certificates"
      className="section-container bg-gray-50 dark:bg-gray-900/40 rounded-3xl"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        Certificates & Achievements
      </motion.h2>
      <p className="section-subtitle">Courses, certifications and recognitions</p>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <FiAward className="text-primary-600 dark:text-primary-400" />
            Certifications
          </h3>
          <div className="space-y-4">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card p-4"
              >
                <p className="font-medium text-gray-800 dark:text-white">{cert.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <FiStar className="text-primary-600 dark:text-primary-400" />
            Achievements
          </h3>
          <div className="space-y-4">
            {achievements.map((ach, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card p-4"
              >
                <p className="font-medium text-gray-800 dark:text-white">{ach.title}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{ach.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
