import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

export const ProjectCard = ({
  image,
  number,
  category,
  name,
  description,
  path,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <Link
        to={path}
        className="group grid w-full grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 rounded-3xl p-3 
      transition border-2 border-edge bg-card-inner shadow-small hover:-translate-y-0.5 
      focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        {/* Left: image */}
        <div className="aspect-16/10 md:col-span-5 overflow-hidden rounded-2xl shadow-small group">
          <img
            src={image}
            alt={`${name} preview`}
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        </div>

        {/* Right: content */}
        <div className="flex min-w-0 flex-col md:col-span-7 justify-between gap-6 px-2 pb-2 md:py-4 md:pr-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-roboto text-xs font-medium tracking-widest text-subtle">
              <span>{number}</span>
              <span className="h-0.5 w-8 rounded-full bg-accent" />
              <span>{category}</span>
            </div>

            <h2 className="font-inter text-xl font-bold tracking-tight text-main md:text-3xl">
              {name}
            </h2>

            <p className="max-w-prose font-inter text-sm leading-relaxed text-muted md:text-base">
              {description}
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex gap-2 font-inter text-sm font-medium text-muted md:text-base">
              <span>Explore Now</span>
              <ArrowUpRight
                size={16}
                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </div>
            <span className="grid size-11 place-items-center rounded-full border-2 border-line bg-surface text-accent shadow-small transition group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
              <ArrowRight size={18} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
