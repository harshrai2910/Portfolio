import { ArrowLeft, ExternalLink, Layers } from "lucide-react";
import { DiGithubBadge } from "react-icons/di";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "motion/react";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

const press = {
  whileHover: { y: -2 },
  whileTap: { scale: 0.97 },
};

export default function ProjectCardHeader({
  name,
  tagline,
  links,
  category,
  techStack,
  image,
  web,
}) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex items-center justify-center w-full px-2 sm:px-4">
        <div className="relative grid w-full max-w-6xl grid-cols-1 gap-5 overflow-hidden rounded-4xl border-2 border-edge bg-card px-4 py-6 shadow-soft md:grid-cols-12 md:gap-10 md:p-10">
          <div className="pointer-events-none absolute top-0 right-0 h-20 w-20 bg-accent/60 blur-3xl" />

          {/* Left: details */}
          <motion.div
            key={name}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="md:col-span-7"
          >
            <motion.div variants={fadeUp}>
              <Link
                to="/projects"
                className="group flex w-fit items-center gap-2 font-inter text-sm text-muted transition-colors hover:text-accent"
              >
                <span className="grid size-7 place-items-center rounded-full border border-line transition group-hover:-translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <ArrowLeft size={15} />
                </span>
                All projects
              </Link>
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="my-4 flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm text-muted"
            >
              <Layers className="h-4 w-4" aria-hidden="true" />
              {category}
            </motion.p>

            <motion.h1
              variants={fadeUp}
              className="font-inter text-4xl font-bold tracking-wide text-main sm:text-5xl"
            >
              {name}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-2xl font-inter text-base text-muted sm:text-lg"
            >
              {tagline}
            </motion.p>

            <motion.ul
              variants={stagger}
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Tech stack"
            >
              {techStack.map((tech) => (
                <motion.li
                  key={tech}
                  variants={pop}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-roboto text-xs text-muted"
                >
                  {tech}
                </motion.li>
              ))}
            </motion.ul>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
              {links.live && (
                <motion.a
                  {...press}
                  href={links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 whitespace-nowrap rounded-full border-2 border-edge bg-surface p-1 pr-7 font-medium text-main shadow-soft transition-colors hover:bg-hover"
                >
                  <span className="rounded-full bg-accent p-3 text-on-accent">
                    <ExternalLink size={18} />
                  </span>
                  View live demo
                </motion.a>
              )}
              <motion.a
                {...press}
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 whitespace-nowrap rounded-full border-2 border-edge bg-surface px-8 py-3 font-medium text-main shadow-small transition-colors hover:bg-hover"
              >
                <DiGithubBadge size={25} aria-hidden="true" />
                View source on GitHub
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right: browser preview */}
          <motion.div
            key={image}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="self-start md:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border-2 border-line bg-card-inner shadow-soft transition duration-300 md:rotate-1 md:hover:rotate-0">
              <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 truncate font-roboto text-sm text-subtle">
                  {web}
                </span>
              </div>
              <img
                src={image}
                alt={`${name} preview`}
                className="aspect-16/10 w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </MotionConfig>
  );
}
