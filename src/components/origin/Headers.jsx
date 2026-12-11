import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export const Headers = ({ data }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-5 w-full mb-10 px-2 md:px-0">
      <div className="flex items-start gap-4 sm:gap-5 min-w-0">
        <div className="shrink-0 px-3 py-2 border-2 border-subtle rounded-lg font-medium text-lg font-roboto text-muted">
          0{data.id}
        </div>

        <div className="w-0.5 rounded-full self-stretch shrink-0 bg-line" />

        <div className="min-w-0 space-y-0 md:space-y-1">
          <p className="font-medium font-roboto text-xs text-subtle">
            {data.label}
          </p>
          <h1 className="font-bold text-xl sm:text-2xl font-inter tracking-wide text-main">
            {data.title}
          </h1>
          <p className="max-w-3xl font-medium font-inter text-sm tracking-wider text-muted">
            {data.description}
          </p>
        </div>
      </div>

      <Link
        to={data.buttonLink}
        className="self-start md:self-auto shrink-0 whitespace-nowrap flex items-center gap-4 font-medium p-1 pl-7 rounded-full bg-surface text-main shadow-soft hover:bg-hover transition-all"
      >
        {data.buttonText}
        <span className="rounded-full border-2 border-accent text-accent p-3">
          <ArrowRight size={18} />
        </span>
      </Link>
    </div>
  );
};
