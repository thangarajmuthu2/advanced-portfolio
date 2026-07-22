import { motion } from "framer-motion";
import { FiCheckCircle, FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { about, profile } from "../data/portfolioData";

const About = () => {
  return (
    <section id="about" className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        About Me
      </motion.h2>
      <p className="section-subtitle">Get to know who I am and what I do</p>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            {about.summary}
          </p>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiMapPin className="text-primary-600 dark:text-primary-400" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiMail className="text-primary-600 dark:text-primary-400" />
              <span>{profile.email}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
              <FiPhone className="text-primary-600 dark:text-primary-400" />
              <span>{profile.phone}</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold mb-4">Highlights</h3>
          <ul className="space-y-4">
            {about.highlights.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <FiCheckCircle className="text-primary-600 dark:text-primary-400 mt-1 flex-shrink-0" />
                <span className="text-gray-600 dark:text-gray-300">{point}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
