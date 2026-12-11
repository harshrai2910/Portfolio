import { Link } from "react-router-dom";
import { ArrowLeft, Check } from "lucide-react";
import { FaLinux, FaDocker } from "react-icons/fa";
import { IoGitNetworkOutline, IoTerminalOutline } from "react-icons/io5";
import { GoWorkflow } from "react-icons/go";
import { DiGithubBadge } from "react-icons/di";

const iconMap = {
  FaLinux,
  FaDocker,
  IoGitNetworkOutline,
  IoTerminalOutline,
  GoWorkflow,
  DiGithubBadge,
};

const panel =
  "rounded-3xl sm:rounded-2xl border border-edge bg-card shadow-soft";
const chip = "border border-line bg-surface text-muted";

export const SystemCardDetails = ({ data }) => {
  const Icon = iconMap[data.icon];
  const environment = Object.entries(data.environment || {});

  return (
    <main className="mx-auto w-full max-w-6xl px-2">
      <Link
        to="/systems"
        className="group inline-flex items-center gap-2 font-inter text-sm text-muted transition-colors hover:text-accent"
      >
        <span
          className={`grid size-8 place-items-center rounded-full transition group-hover:-translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent ${chip}`}
        >
          <ArrowLeft size={15} />
        </span>
        All systems
      </Link>

      <header className="mt-6 flex flex-col gap-4">
        <span
          className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 font-roboto text-[10px] uppercase tracking-wider ${chip}`}
        >
          {Icon && <Icon size={13} />}
          {data.tag}
        </span>
        <h1 className="font-inter text-3xl font-semibold tracking-wide text-main sm:text-4xl">
          {data.title}
        </h1>
        <p className="max-w-2xl font-inter text-base leading-relaxed text-muted">
          {data.description}
        </p>
      </header>

      <section className={`mt-8 p-1 sm:p-2 ${panel}`}>
        <div className="overflow-hidden rounded-2xl bg-page">
          <img
            src={data.image}
            alt={`${data.name} preview`}
            className="aspect-video w-full object-cover object-top"
          />
        </div>
        <div className="flex items-center justify-between gap-3 px-2 py-2">
          <h2 className="font-inter text-lg font-semibold text-main">
            {data.name}
          </h2>
          <span className="grid size-11 place-items-center rounded-full border-2 border-line bg-surface text-accent shadow-small">
            {Icon && <Icon size={18} />}
          </span>
        </div>
      </section>

      {/* Environment + Experience */}
      <div className="mt-6 grid gap-6 md:grid-cols-5">
        <section className={`p-5 sm:p-6 md:col-span-2 ${panel}`}>
          <h2 className="font-inter text-lg font-semibold text-main">
            Environment
          </h2>
          <div className="mt-2 border-t border-line" />
          <dl className="mt-3 flex flex-col divide-y divide-line">
            {environment.map(([key, value]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4 py-3"
              >
                <dt className="font-roboto text-xs capitalize text-subtle">
                  {key}
                </dt>
                <dd className="font-inter text-sm font-medium text-main">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={`p-5 sm:p-6 md:col-span-3 ${panel}`}>
          <h2 className="font-inter text-lg font-semibold text-main">
            What I've worked with
          </h2>
          <div className="mt-2 border-t border-line" />
          <ul className="mt-4 flex flex-wrap gap-2 font-inter">
            {data.experience?.map((item) => (
              <li
                key={item}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs ${chip}`}
              >
                <Check size={13} className="text-accent" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};
