import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion, MotionConfig } from "motion/react";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
};

export const EngineeredCardHeader = ({ data }) => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex items-center justify-center w-full px-2 sm:px-4">
        <motion.div
          key={data.title}
          variants={stagger}
          initial="hidden"
          animate="show"
          className="relative flex w-full max-w-6xl flex-col items-start overflow-hidden rounded-4xl border-2 border-edge bg-card px-4 py-6 shadow-soft md:p-10"
        >
          <motion.div variants={fadeUp}>
            <Link
              to="/engineering"
              className="group mb-5 inline-flex items-center gap-2 font-inter text-sm text-muted transition-colors hover:text-accent"
            >
              <span className="grid size-7 place-items-center rounded-full border border-line transition group-hover:-translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                <ArrowLeft size={15} />
              </span>
              All engineering
            </Link>
          </motion.div>

          <div className="relative w-full">
            {/* tags */}
            <motion.div
              variants={stagger}
              className="mb-5 flex flex-wrap gap-2"
            >
              {data.tags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={pop}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-roboto text-xs text-muted"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>

            {/* title */}
            <motion.h1
              variants={fadeUp}
              className="font-inter text-4xl font-bold tracking-wide text-main sm:text-5xl"
            >
              {data.title}
            </motion.h1>

            {/* subtitle */}
            <motion.p
              variants={fadeUp}
              className="mt-3 max-w-2xl font-inter text-base text-muted sm:text-lg"
            >
              {data.subtitle}
            </motion.p>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
};
