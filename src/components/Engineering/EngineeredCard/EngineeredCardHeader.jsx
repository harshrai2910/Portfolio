import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export const EngineeredCardHeader = ({ data }) => {
  return (
    <div className="flex items-center justify-center w-full px-2 sm:px-4">
      <div className="relative flex w-full max-w-6xl flex-col items-start overflow-hidden rounded-4xl border-2 border-edge bg-card px-4 py-6 shadow-soft md:p-10">
        <Link
          to="/engineering"
          className="group mb-5 inline-flex items-center gap-2 font-inter text-sm text-muted transition-colors hover:text-accent"
        >
          <span className="grid size-7 place-items-center rounded-full border border-line transition group-hover:-translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
            <ArrowLeft size={15} />
          </span>
          All engineering
        </Link>

        <div className="relative w-full">
          {/* tags */}
          <div className="mb-5 flex flex-wrap gap-2">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-line bg-surface px-3 py-1 font-roboto text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* title */}
          <h1 className="font-inter text-4xl font-bold tracking-wide text-main sm:text-5xl">
            {data.title}
          </h1>

          {/* subtitle */}
          <p className="mt-3 max-w-2xl font-inter text-base text-muted sm:text-lg">
            {data.subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
