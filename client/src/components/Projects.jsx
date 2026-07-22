import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiClock } from "react-icons/fi";
import api from "../utils/api";
import { fallbackProjects } from "../data/portfolioData";

const ProjectCard = ({ project, idx }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: idx * 0.1 }}
    className="card p-6 flex flex-col h-full"
  >
    <div className="flex items-start justify-between mb-3">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
        {project.title}
      </h3>
      {project.featured && (
        <span className="text-xs px-2 py-1 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 font-medium whitespace-nowrap ml-2">
          Featured
        </span>
      )}
    </div>

    {project.duration && (
      <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
        <FiClock size={12} />
        <span>{project.duration}</span>
      </div>
    )}

    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4 flex-grow">
      {project.description}
    </p>

    <div className="flex flex-wrap gap-2 mb-5">
      {(project.techStack || []).map((tech) => (
        <span
          key={tech}
          className="text-xs px-2.5 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300"
        >
          {tech}
        </span>
      ))}
    </div>

    <div className="flex items-center gap-4 mt-auto">
      {project.githubLink && (
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
        >
          <FiGithub /> Code
        </a>
      )}
      {project.liveLink && (
        <a
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400"
        >
          <FiExternalLink /> Live Demo
        </a>
      )}
    </div>
  </motion.div>
);

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await api.get("/projects");
        if (res.data?.data?.length > 0) {
          setProjects(res.data.data);
        } else {
          setProjects(fallbackProjects);
          setUsingFallback(true);
        }
      } catch (error) {
        console.warn("Could not fetch projects from API, using fallback data.");
        setProjects(fallbackProjects);
        setUsingFallback(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="projects" className="section-container">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="section-title"
      >
        Projects
      </motion.h2>
      <p className="section-subtitle">
        A few things I've built using the MERN stack
      </p>

      {loading ? (
        <div className="text-center text-gray-400">Loading projects...</div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={project._id || idx} project={project} idx={idx} />
          ))}
        </div>
      )}

      {usingFallback && (
        <p className="text-center text-xs text-gray-400 mt-6">
          (Showing cached project data — connect the backend to load live data from MongoDB.)
        </p>
      )}
    </section>
  );
};

export default Projects;
