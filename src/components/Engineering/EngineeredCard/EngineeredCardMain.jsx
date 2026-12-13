import {
  ChevronRight,
  ArrowRight,
  Timer,
  Zap,
  Lightbulb,
  AlertTriangle,
  Activity,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Code,
  Cookie,
  Copy,
  Database,
  Gauge,
  Globe,
  Hourglass,
  KeyRound,
  Layers,
  Lock,
  Monitor,
  Network,
  RefreshCw,
  Route,
  Send,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Split,
  User,
  UserCheck,
  Workflow,
  XCircle,
} from "lucide-react";
import { motion, MotionConfig } from "motion/react";

const iconMap = {
  ChevronRight,
  ArrowRight,
  Timer,
  Zap,
  Lightbulb,
  AlertTriangle,
  Activity,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Cloud,
  Code,
  Cookie,
  Copy,
  Database,
  Gauge,
  Globe,
  Hourglass,
  KeyRound,
  Layers,
  Lock,
  Monitor,
  Network,
  RefreshCw,
  Route,
  Send,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Split,
  User,
  UserCheck,
  Workflow,
  XCircle,
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.8 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 20 },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const inView = {
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.2 },
};

const lift = { y: -4, transition: { duration: 0.2 } };

const renderIcon = ({ icon, style, size }) => {
  const Icon = iconMap[icon];
  return Icon ? <Icon className={style} size={size} /> : null;
};

const SectionHeader = ({ n, title }) => (
  <motion.div
    variants={stagger}
    {...inView}
    className="mb-5 flex items-center gap-4 font-inter"
  >
    <motion.span
      variants={pop}
      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line font-roboto text-sm text-muted"
    >
      {n}
    </motion.span>
    <motion.h2
      variants={fadeUp}
      className={"text-xl font-semibold sm:text-2xl text-main"}
    >
      {title}
    </motion.h2>
  </motion.div>
);

const Flow = ({ steps, label, accent }) => (
  <>
    {label && <p className={`mb-2 font-roboto text-xs text-subtle`}>{label}</p>}
    <motion.div
      variants={stagger}
      {...inView}
      className="flex flex-wrap items-center gap-2"
    >
      {steps.map(({ icon, label: text, hot }, i) => (
        <motion.div
          key={text}
          variants={pop}
          className="flex items-center gap-2"
        >
          <div
            className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${
              hot
                ? "border-accent/50 bg-accent/10 text-accent"
                : "border-line bg-surface text-main"
            }`}
          >
            {renderIcon({ icon, style: "", size: 16 })}
            <span>{text}</span>
          </div>
          {i < steps.length - 1 && (
            <ChevronRight
              size={16}
              className={accent ? "text-accent" : "text-subtle"}
            />
          )}
        </motion.div>
      ))}
    </motion.div>
  </>
);

export const EngineeredCardMain = ({ data }) => {
  const { challenge, bottleneck, solution, results, takeaways } = data;
  const divider = `w-full border-t border-line`;

  return (
    <div className="flex items-center justify-center w-full px-2 sm:px-4">
      <div className="flex w-full max-w-6xl flex-col gap-10 rounded-4xl border-2 border-edge bg-card px-4 py-6 shadow-soft md:p-10">
        {/* Challenge */}
        <section>
          <SectionHeader n={challenge.number} title={challenge.title} />
          <div className="grid gap-6 font-inter md:grid-cols-[1.4fr_1fr]">
            <motion.div
              variants={stagger}
              {...inView}
              className="space-y-3 leading-relaxed text-muted"
            >
              {challenge.paragraphs.map((para, index) => (
                <motion.p key={index} variants={fadeUp}>
                  {para}
                </motion.p>
              ))}
            </motion.div>
            <div
              className={`flex flex-col justify-center gap-2 rounded-2xl border p-6 border-line bg-card-inner`}
            >
              {renderIcon({
                icon: challenge.stat.icon,
                style: "text-accent",
                size: 22,
              })}
              <p className={`text-4xl font-bold text-main`}>
                {challenge.stat.value}
              </p>
              <p className={`text-sm text-muted`}>{challenge.stat.label}</p>
            </div>
          </div>
        </section>

        <div className={divider} />

        {/* Bottleneck */}
        <section>
          <SectionHeader n={bottleneck.number} title={bottleneck.title} />
          <p className={`font-inter leading-relaxed text-muted`}>
            {bottleneck.intro}
          </p>
          <div
            className={`mt-5 rounded-2xl border p-5 font-inter border-line bg-card-inner`}
          >
            <Flow steps={bottleneck.flow} label="Original execution flow" />
            <div className="mt-4 flex items-start gap-2 text-sm text-amber-700 dark:text-amber-400">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" />
              <span>{bottleneck.warning}</span>
            </div>
          </div>
          <p className={`mt-5 font-inter leading-relaxed text-muted`}>
            {bottleneck.closing}
          </p>
        </section>

        <div className={divider} />

        {/* Solution */}
        <section className="font-inter">
          <SectionHeader n={solution.number} title={solution.statusTitle} />
          <p className={`mb-5 leading-relaxed text-muted`}>{solution.intro}</p>

          <div className="space-y-4">
            {[solution.mainFlow, solution.backgroundFlow].map((flow) => (
              <motion.div
                variants={pop}
                {...inView}
                whileHover={lift}
                key={flow.label}
                className={`rounded-2xl border p-5 border-line bg-card-inner`}
              >
                <Flow steps={flow.steps} label={flow.label} accent />
              </motion.div>
            ))}
          </div>

          <h3 className={`mb-3 mt-7 font-semibold text-main`}>
            {solution.title}
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {solution.statuses.map(({ icon, name, desc, tone }) => (
              <motion.div
                variants={pop}
                {...inView}
                whileHover={lift}
                key={name}
                className={`rounded-2xl border p-4 border-line bg-card-inner`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tone}`}
                >
                  {renderIcon({ icon, style: "", size: 14 })}
                  {name}
                </span>
                <p className={`mt-3 text-sm text-muted`}>{desc}</p>
              </motion.div>
            ))}
          </div>

          <p className={`mt-5 leading-relaxed text-muted`}>
            {solution.closing}
          </p>
        </section>

        <div className={divider} />

        {/* Results */}
        <section className="font-inter">
          <SectionHeader n={results.number} title={results.title} />

          <motion.div
            variants={stagger}
            {...inView}
            className={`mb-5 flex flex-wrap items-center justify-center gap-4 rounded-2xl border p-6 sm:gap-8 border-line bg-card-inner`}
          >
            <motion.span
              variants={pop}
              className={`text-3xl font-bold line-through decoration-2 sm:text-5xl text-subtle`}
            >
              {results.before}
            </motion.span>
            <motion.span variants={pop}>
              <ArrowRight className="text-accent" size={28} />
            </motion.span>
            <motion.span
              variants={pop}
              className="flex items-center gap-2 text-4xl font-bold text-accent sm:text-6xl"
            >
              <Zap size={32} className="hidden sm:block" />
              {results.after}
            </motion.span>
          </motion.div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-105 text-left text-sm">
              <thead>
                <tr
                  className={`border-b font-roboto text-xs border-line text-subtle`}
                >
                  <th className="py-3 pr-4 font-medium">Metric</th>
                  <th className="py-3 pr-4 font-medium">Before</th>
                  <th className="py-3 font-medium">After</th>
                </tr>
              </thead>
              <motion.tbody variants={stagger} {...inView}>
                {results.metrics.map((m) => (
                  <motion.tr
                    key={m.label}
                    variants={fadeUp}
                    className={`border-b last:border-0 border-line`}
                  >
                    <td className={`py-3 pr-4 font-medium text-main`}>
                      {m.label}
                    </td>
                    <td className={`py-3 pr-4 text-muted`}>{m.before}</td>
                    <td className="py-3 font-medium text-accent">{m.after}</td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </div>

          {results.closing && (
            <p className={`mt-5 leading-relaxed text-muted`}>
              {results.closing}
            </p>
          )}
        </section>

        <div className={divider} />

        {/* Takeaways */}
        <section className="font-inter">
          <SectionHeader n={takeaways.number} title={takeaways.title} />
          <p className={`mb-5 text-muted`}>{takeaways.intro}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {takeaways.items.map(({ icon, title, desc }) => (
              <motion.div
                variants={pop}
                {...inView}
                whileHover={lift}
                key={title}
                className={`flex gap-4 rounded-2xl border p-5 border-line bg-card-inner`}
              >
                <motion.span
                  variants={stagger}
                  {...inView}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent"
                >
                  {renderIcon({ icon, style: "", size: 20 })}
                </motion.span>
                <div>
                  <h3 className={`font-semibold text-main`}>{title}</h3>
                  <p className={`mt-1 text-sm text-muted`}>{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.blockquote
            variants={fadeUp}
            {...inView}
            className="mt-6 flex gap-4 rounded-2xl border border-accent/30 bg-accent/10 p-5"
          >
            <Lightbulb className="mt-1 shrink-0 text-accent" size={22} />
            <p className={`leading-relaxed text-main`}>
              <span className="font-semibold">{takeaways.quote.label}</span>
              {takeaways.quote.text}
            </p>
          </motion.blockquote>
        </section>
      </div>
    </div>
  );
};
