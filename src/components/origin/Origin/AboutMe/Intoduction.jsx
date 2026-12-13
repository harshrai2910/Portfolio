import { ArrowRight } from "lucide-react";
import { IoLogoLinkedin } from "react-icons/io";
import { DiGithubBadge } from "react-icons/di";
import { TbBrandLeetcode } from "react-icons/tb";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const links = [
  {
    name: "LinkedIn",
    link: "https://www.linkedin.com/in/harsh-rai-842126333/",
    icon: <IoLogoLinkedin />,
  },
  {
    name: "GitHub",
    link: "https://github.com/harshrai2910",
    icon: <DiGithubBadge />,
  },
  {
    name: "LeetCode",
    link: "https://leetcode.com/u/Harsh_rai_2025/",
    icon: <TbBrandLeetcode />,
  },
];

export const Introduction = () => {
  return (
    <div className="space-y-4 min-w-0 w-full">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium font-roboto text-subtle">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent ring-4 ring-accent/20"></span>
        <p className="uppercase">MERN Developer</p>
        <span>•</span>
        <p className="uppercase">Backend Focused</p>
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-inter tracking-wide mb-5 text-main">
        Hi! I'm Harsh Rai
      </h1>

      <p className="text-lg sm:text-xl font-medium max-w-sm font-inter tracking-wide mb-7 text-muted">
        I build full-stack web apps, with a soft spot for the backend.
      </p>

      <div className="flex flex-wrap gap-2 mb-7">
        <Link
          to="/projects"
          className="flex items-center gap-4 font-medium p-1 pr-7 rounded-full border-2 border-edge bg-surface text-main shadow-soft hover:bg-hover transition-all whitespace-nowrap"
        >
          <span className="rounded-full bg-accent text-on-accent p-3">
            <ArrowRight size={18} />
          </span>
          View My Projects
        </Link>

        <motion.a
          whileHover={{ y: -3 }}
          href={`${import.meta.env.BASE_URL}Harsh_Rai_Resume.pdf`}
          download="Harsh_Rai_Resume.pdf"
          className="flex items-center font-medium px-8 py-3 rounded-full border-2 border-edge bg-surface text-main shadow-small hover:bg-hover transition-all whitespace-nowrap"
        >
          Download Resume
        </motion.a>
      </div>

      <div className="flex items-center gap-3">
        {links.map((link) => (
          <motion.a
            whileHover={{ scale: 1.05 }}
            key={link.name}
            href={link.link}
            target="_blank"
            rel="noreferrer"
            title={link.name}
            aria-label={link.name}
            className="text-2xl p-2 rounded-full flex items-center justify-center bg-surface text-main shadow-soft hover:text-accent transition-all duration-300"
          >
            {link.icon}
          </motion.a>
        ))}
      </div>
    </div>
  );
};
