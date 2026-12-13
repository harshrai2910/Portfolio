import { ArrowRight, Link2 } from "lucide-react";
import { FaLinux, FaDocker } from "react-icons/fa";
import { IoGitNetworkOutline, IoTerminalOutline } from "react-icons/io5";
import { GoWorkflow } from "react-icons/go";
import { DiGithubBadge } from "react-icons/di";
import { Link } from "react-router-dom";

const iconMap = {
  FaLinux,
  FaDocker,
  IoGitNetworkOutline,
  IoTerminalOutline,
  GoWorkflow,
  DiGithubBadge,
};

export default function SystemCard({ data }) {
  const Icon = iconMap[data.icon];

  return (
    <Link
      to={data.path}
      className="group relative flex h-full w-full min-w-0 flex-col rounded-3xl sm:rounded-2xl border border-edge bg-card-inner p-1 sm:p-2 shadow-soft transition duration-300 ease-in-out hover:-translate-y-1 hover:bg-hover"
    >
      <div className="relative">
        <div className="absolute top-2 z-10 right-2 flex items-center gap-1 rounded-lg bg-black/60 px-1.5 py-0.5 text-xs text-zinc-100">
          <Link2 size={20} />
          <p className="grid grid-cols-[0fr] opacity-0 transition-all duration-300 ease-in-out group-hover:grid-cols-[1fr] group-hover:opacity-100">
            <span className="overflow-hidden whitespace-nowrap">Explore</span>
          </p>
        </div>

        <div className="group overflow-hidden rounded-2xl bg-page">
          <img
            src={data.image}
            alt={`${data.name} preview`}
            className="aspect-16/10 w-full object-cover object-top transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        </div>
      </div>

      <h3 className="mt-1 px-2 text-lg font-semibold font-inter tracking-wide text-main">
        {data.name}
      </h3>

      <div className="mx-2 mt-1 border-t border-line" />

      <div className="mt-2 flex items-center justify-between gap-3 px-2 pb-1">
        <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-roboto text-[10px] uppercase tracking-wider text-muted">
          {Icon && <Icon size={13} />}
          {data.tag}
        </span>

        <span className="grid size-11 place-items-center rounded-full border-2 border-line bg-surface text-accent shadow-small transition group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
          <ArrowRight size={18} />
        </span>
      </div>
    </Link>
  );
}
