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

const t = {
  text: "text-main",
  muted: "text-muted",
  faint: "text-subtle",
  inner: "border-line bg-card-inner",
  line: "border-line",
};

const renderIcon = ({ icon, style, size }) => {
  const Icon = iconMap[icon];
  return Icon ? <Icon className={style} size={size} /> : null;
};

const SectionHeader = ({ n, title }) => (
  <div className="mb-5 flex items-center gap-4 font-inter">
    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line font-roboto text-sm text-muted">
      {n}
    </span>
    <h2 className={`text-xl font-semibold sm:text-2xl ${t.text}`}>{title}</h2>
  </div>
);

const Flow = ({ steps, label, accent }) => (
  <div>
    {label && <p className={`mb-2 font-roboto text-xs ${t.faint}`}>{label}</p>}
    <div className="flex flex-wrap items-center gap-2">
      {steps.map(({ icon, label: text, hot }, i) => (
        <div key={text} className="flex items-center gap-2">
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
              className={accent ? "text-accent" : t.faint}
            />
          )}
        </div>
      ))}
    </div>
  </div>
);

export const EngineeredCardMain = ({ data }) => {
  const { challenge, bottleneck, solution, results, takeaways } = data;
  const divider = `w-full border-t ${t.line}`;

  return (
    <div className="flex items-center justify-center w-full px-2 sm:px-4">
      <div className="flex w-full max-w-6xl flex-col gap-10 rounded-4xl border-2 border-edge bg-card px-4 py-6 shadow-soft md:p-10">
        {/* Challenge */}
        <section>
          <SectionHeader n={challenge.number} title={challenge.title} />
          <div className="grid gap-6 font-inter md:grid-cols-[1.4fr_1fr]">
            <div className={`space-y-3 leading-relaxed ${t.muted}`}>
              {challenge.paragraphs.map((para, index) => (
                <p key={index}>{para}</p>
              ))}
            </div>
            <div
              className={`flex flex-col justify-center gap-2 rounded-2xl border p-6 ${t.inner}`}
            >
              {renderIcon({
                icon: challenge.stat.icon,
                style: "text-accent",
                size: 22,
              })}
              <p className={`text-4xl font-bold ${t.text}`}>
                {challenge.stat.value}
              </p>
              <p className={`text-sm ${t.muted}`}>{challenge.stat.label}</p>
            </div>
          </div>
        </section>

        <div className={divider} />

        {/* Bottleneck */}
        <section>
          <SectionHeader n={bottleneck.number} title={bottleneck.title} />
          <p className={`font-inter leading-relaxed ${t.muted}`}>
            {bottleneck.intro}
          </p>
          <div className={`mt-5 rounded-2xl border p-5 font-inter ${t.inner}`}>
            <Flow steps={bottleneck.flow} label="Original execution flow" />
            <div className="mt-4 flex items-start gap-2 text-sm text-amber-700 dark:text-amber-400">
              <AlertTriangle size={16} className="mt-0.5 shrink-0" />
              <span>{bottleneck.warning}</span>
            </div>
          </div>
          <p className={`mt-5 font-inter leading-relaxed ${t.muted}`}>
            {bottleneck.closing}
          </p>
        </section>

        <div className={divider} />

        {/* Solution */}
        <section className="font-inter">
          <SectionHeader n={solution.number} title={solution.statusTitle} />
          <p className={`mb-5 leading-relaxed ${t.muted}`}>{solution.intro}</p>

          <div className="space-y-4">
            {[solution.mainFlow, solution.backgroundFlow].map((flow) => (
              <div
                key={flow.label}
                className={`rounded-2xl border p-5 ${t.inner}`}
              >
                <Flow steps={flow.steps} label={flow.label} accent />
              </div>
            ))}
          </div>

          <h3 className={`mb-3 mt-7 font-semibold ${t.text}`}>
            {solution.title}
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {solution.statuses.map(({ icon, name, desc, tone }) => (
              <div key={name} className={`rounded-2xl border p-4 ${t.inner}`}>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium ${tone}`}
                >
                  {renderIcon({ icon, style: "", size: 14 })}
                  {name}
                </span>
                <p className={`mt-3 text-sm ${t.muted}`}>{desc}</p>
              </div>
            ))}
          </div>

          <p className={`mt-5 leading-relaxed ${t.muted}`}>
            {solution.closing}
          </p>
        </section>

        <div className={divider} />

        {/* Results */}
        <section className="font-inter">
          <SectionHeader n={results.number} title={results.title} />

          <div
            className={`mb-5 flex flex-wrap items-center justify-center gap-4 rounded-2xl border p-6 sm:gap-8 ${t.inner}`}
          >
            <span
              className={`text-3xl font-bold line-through decoration-2 sm:text-5xl ${t.faint}`}
            >
              {results.before}
            </span>
            <ArrowRight className="text-accent" size={28} />
            <span className="flex items-center gap-2 text-4xl font-bold text-accent sm:text-6xl">
              <Zap size={32} className="hidden sm:block" />
              {results.after}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-105 text-left text-sm">
              <thead>
                <tr
                  className={`border-b font-roboto text-xs ${t.line} ${t.faint}`}
                >
                  <th className="py-3 pr-4 font-medium">Metric</th>
                  <th className="py-3 pr-4 font-medium">Before</th>
                  <th className="py-3 font-medium">After</th>
                </tr>
              </thead>
              <tbody>
                {results.metrics.map((m) => (
                  <tr
                    key={m.label}
                    className={`border-b last:border-0 ${t.line}`}
                  >
                    <td className={`py-3 pr-4 font-medium ${t.text}`}>
                      {m.label}
                    </td>
                    <td className={`py-3 pr-4 ${t.muted}`}>{m.before}</td>
                    <td className="py-3 font-medium text-accent">{m.after}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {results.closing && (
            <p className={`mt-5 leading-relaxed ${t.muted}`}>
              {results.closing}
            </p>
          )}
        </section>

        <div className={divider} />

        {/* Takeaways */}
        <section className="font-inter">
          <SectionHeader n={takeaways.number} title={takeaways.title} />
          <p className={`mb-5 ${t.muted}`}>{takeaways.intro}</p>

          <div className="grid gap-4 sm:grid-cols-2">
            {takeaways.items.map(({ icon, title, desc }) => (
              <div
                key={title}
                className={`flex gap-4 rounded-2xl border p-5 ${t.inner}`}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  {renderIcon({ icon, style: "", size: 20 })}
                </span>
                <div>
                  <h3 className={`font-semibold ${t.text}`}>{title}</h3>
                  <p className={`mt-1 text-sm ${t.muted}`}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <blockquote className="mt-6 flex gap-4 rounded-2xl border border-accent/30 bg-accent/10 p-5">
            <Lightbulb className="mt-1 shrink-0 text-accent" size={22} />
            <p className={`leading-relaxed ${t.text}`}>
              <span className="font-semibold">{takeaways.quote.label}</span>
              {takeaways.quote.text}
            </p>
          </blockquote>
        </section>
      </div>
    </div>
  );
};
