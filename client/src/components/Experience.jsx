import { motion } from "framer-motion";
import { FiBriefcase } from "react-icons/fi";
import { experience } from "../data/portfolioData";

const Experience = () => {
  return (
    <section
      id="experience"
      className="section-container bg-gray-50 dark:bg-gray-900/40 rounded-3xl"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        Experience
      </motion.h2>
      <p className="section-subtitle">My professional journey so far</p>

      <div className="max-w-3xl mx-auto">
        {experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="card p-6 mb-6 relative pl-8"
          >
            <div className="absolute left-0 top-6 w-2 h-2 rounded-full bg-primary-600 dark:bg-primary-400" />
            <div className="flex items-center gap-2 mb-1">
              <FiBriefcase className="text-primary-600 dark:text-primary-400" />
              <h3 className="font-semibold text-lg text-gray-800 dark:text-white">
                {exp.role}
              </h3>
            </div>
            <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
              {exp.company}
            </p>
            <p className="text-sm text-gray-400 mb-4">{exp.duration}</p>
            <ul className="space-y-2">
              {exp.points.map((point, pIdx) => (
                <li
                  key={pIdx}
                  className="text-gray-600 dark:text-gray-300 text-sm flex items-start gap-2"
                >
                  <span className="text-primary-600 dark:text-primary-400 mt-1">▹</span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
