import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "../data/portfolioData";

const Footer = () => {
  return (
    <footer className="bg-gray-900 dark:bg-black text-gray-400 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-primary-400 transition-colors"
          >
            <FiGithub size={20} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-primary-400 transition-colors"
          >
            <FiLinkedin size={20} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="hover:text-primary-400 transition-colors"
          >
            <FiMail size={20} />
          </a>
        </div>
        <p className="text-xs text-gray-500">
          Built with the MERN Stack
        </p>
      </div>
    </footer>
  );
};

export default Footer;
