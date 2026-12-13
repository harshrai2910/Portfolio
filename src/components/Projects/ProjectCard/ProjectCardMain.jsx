import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Database,
  GraduationCap,
  Globe,
  Lightbulb,
  MessageSquare,
  Rocket,
  Search,
  Server,
  ShieldCheck,
  UserCircle,
  Users,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";

/* ---------- animation presets ---------- */

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const slideIn = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.7 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
};

const lift = { y: -4, transition: { duration: 0.2 } };

/* ---------- styles and icons ---------- */

const s = {
  panel: "border-edge bg-card",
  card: "rounded-2xl border border-line bg-card-inner p-5 shadow-small",
  title: "text-main",
  body: "text-muted",
  muted: "text-subtle",
  accent: "text-accent",
};

const FEATURE_ICONS = {
  Authentication: ShieldCheck,
  "Student Profiles": UserCircle,
  "Connection System": Users,
  "Community Posts": MessageSquare,
  "User Discovery": Search,
};

const DEPLOYMENT_ICONS = {
  frontend: Globe,
  backend: Server,
  database: Database,
  storage: Cloud,
};

/* ---------- small components ---------- */

function IconBadge({ icon: Icon, size = 18 }) {
  return (
    <motion.span
      variants={pop}
      {...inView}
      className="inline-flex rounded-full bg-accent p-2.5 text-on-accent"
    >
      <Icon size={size} aria-hidden="true" />
    </motion.span>
  );
}

function Panel({ n, title, children }) {
  return (
    <motion.section
      variants={fadeUp}
      {...inView}
      viewport={{ once: true, amount: 0.1 }}
      className={`relative w-full max-w-6xl overflow-hidden rounded-4xl border-2 px-4 py-6 shadow-soft md:p-10 ${s.panel}`}
    >
      {title && (
        <motion.div
          variants={stagger}
          {...inView}
          className="mb-5 flex items-center gap-4"
        >
          <motion.span
            variants={pop}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-line font-roboto text-sm text-muted"
          >
            {n}
          </motion.span>
          <motion.h2
            variants={slideIn}
            className={`text-xl font-semibold sm:text-2xl ${s.title}`}
          >
            {title}
          </motion.h2>
        </motion.div>
      )}
      {children}
    </motion.section>
  );
}

function CheckList({ items }) {
  return (
    <motion.ul variants={stagger} {...inView} className="space-y-2.5">
      {items.map((item) => (
        <motion.li
          key={item}
          variants={slideIn}
          className={`flex items-start gap-2.5 font-inter ${s.body}`}
        >
          <CheckCircle2
            className={`mt-1 h-4 w-4 shrink-0 ${s.accent}`}
            aria-hidden="true"
          />
          <span>{item}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

/* ---------- main section ---------- */

export default function ProjectMainSection({ project }) {
  if (!project) return null;

  const {
    statistics,
    overview,
    features,
    engineering,
    deployment,
    learnings,
    futureScope,
  } = project;

  return (
    <MotionConfig reducedMotion="user">
      <main className="flex w-full flex-col items-center gap-6 px-2 sm:px-4">
        {/* Statistics */}
        {statistics?.length > 0 && (
          <Panel>
            <motion.dl
              variants={stagger}
              {...inView}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {statistics.map(({ value, label }) => (
                <motion.div
                  key={label}
                  variants={pop}
                  whileHover={lift}
                  className={`flex items-center justify-between ${s.card}`}
                >
                  <dt className={`font-roboto text-sm ${s.muted}`}>{label}</dt>
                  <dd className={`font-inter text-xl font-bold ${s.title}`}>
                    {value}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>
          </Panel>
        )}

        {/* Overview */}
        <Panel n="01" title="Project overview">
          <motion.div
            variants={stagger}
            {...inView}
            className="grid gap-4 md:grid-cols-2"
          >
            <motion.div variants={fadeUp} whileHover={lift} className={s.card}>
              <h3
                className={`flex items-center gap-2 font-inter font-semibold ${s.title}`}
              >
                <AlertTriangle
                  className="h-4 w-4 text-amber-500"
                  aria-hidden="true"
                />
                The problem
              </h3>
              <p className={`mt-2 font-inter leading-relaxed ${s.body}`}>
                {overview.problem}
              </p>
            </motion.div>
            <motion.div variants={fadeUp} whileHover={lift} className={s.card}>
              <h3
                className={`flex items-center gap-2 font-inter font-semibold ${s.title}`}
              >
                <Lightbulb
                  className="h-4 w-4 text-emerald-500"
                  aria-hidden="true"
                />
                The solution
              </h3>
              <p className={`mt-2 font-inter leading-relaxed ${s.body}`}>
                {overview.solution}
              </p>
            </motion.div>
          </motion.div>
        </Panel>

        {/* Features */}
        <Panel n="02" title="Key features">
          <motion.div
            variants={stagger}
            {...inView}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map(({ title, description }) => {
              const Icon = FEATURE_ICONS[title] ?? CheckCircle2;
              return (
                <motion.article
                  key={title}
                  variants={fadeUp}
                  whileHover={lift}
                  className={s.card}
                >
                  <Icon className={`h-5 w-5 ${s.accent}`} aria-hidden="true" />
                  <h3 className={`mt-3 font-inter font-semibold ${s.title}`}>
                    {title}
                  </h3>
                  <p
                    className={`mt-1.5 font-inter text-sm leading-relaxed ${s.body}`}
                  >
                    {description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </Panel>

        {/* Engineering */}
        <Panel n="03" title="Engineering decisions">
          <motion.div
            variants={stagger}
            {...inView}
            className="grid gap-4 md:grid-cols-2"
          >
            <motion.div variants={fadeUp} className={s.card}>
              <h3 className={`mb-3 font-inter font-semibold ${s.title}`}>
                Architecture
              </h3>
              <CheckList items={engineering.architecture} />
            </motion.div>
            <motion.div variants={fadeUp} className={s.card}>
              <h3 className={`mb-3 font-inter font-semibold ${s.title}`}>
                Implementation
              </h3>
              <CheckList items={engineering.implementations} />
            </motion.div>
          </motion.div>
        </Panel>

        {/* Challenges */}
        {engineering.challenges?.length > 0 && (
          <Panel n="04" title="Challenges & solutions">
            <div className="space-y-4">
              {engineering.challenges.map((c) => (
                <motion.article
                  key={c.title}
                  variants={fadeUp}
                  {...inView}
                  className={s.card}
                >
                  <h3 className={`font-inter text-lg font-semibold ${s.title}`}>
                    {c.title}
                  </h3>
                  <motion.dl
                    variants={stagger}
                    {...inView}
                    className="mt-4 space-y-4"
                  >
                    {[
                      ["Problem", c.problem],
                      ["Solution", c.solution],
                      ["Result", c.result],
                    ].map(([label, text]) => (
                      <motion.div
                        key={label}
                        variants={slideIn}
                        className="grid gap-1 sm:grid-cols-[6rem_1fr] sm:gap-4"
                      >
                        <dt
                          className={`font-roboto text-sm font-medium ${s.accent}`}
                        >
                          {label}
                        </dt>
                        <dd className={`font-inter ${s.body}`}>{text}</dd>
                      </motion.div>
                    ))}
                  </motion.dl>
                </motion.article>
              ))}
            </div>
          </Panel>
        )}

        {/* Deployment */}
        <Panel n="05" title="Deployment">
          <motion.dl
            variants={stagger}
            {...inView}
            className="grid grid-cols-2 gap-4 lg:grid-cols-4"
          >
            {Object.entries(deployment).map(([key, value]) => {
              const Icon = DEPLOYMENT_ICONS[key] ?? Server;
              return (
                <motion.div
                  key={key}
                  variants={pop}
                  whileHover={lift}
                  className={s.card}
                >
                  <Icon className={`h-5 w-5 ${s.accent}`} aria-hidden="true" />
                  <dt
                    className={`mt-3 font-roboto text-sm capitalize ${s.muted}`}
                  >
                    {key}
                  </dt>
                  <dd className={`font-inter font-semibold ${s.title}`}>
                    {value}
                  </dd>
                </motion.div>
              );
            })}
          </motion.dl>
        </Panel>

        {/* Learnings + future scope */}
        <Panel>
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <IconBadge icon={GraduationCap} size={16} />
                <h2 className={`font-inter text-xl font-bold ${s.title}`}>
                  What I learned
                </h2>
              </div>
              <CheckList items={learnings} />
            </div>
            <div>
              <div className="mb-5 flex items-center gap-3">
                <IconBadge icon={Rocket} size={16} />
                <h2 className={`font-inter text-xl font-bold ${s.title}`}>
                  What's next
                </h2>
              </div>
              <CheckList items={futureScope} />
            </div>
          </div>
        </Panel>
      </main>
    </MotionConfig>
  );
}
