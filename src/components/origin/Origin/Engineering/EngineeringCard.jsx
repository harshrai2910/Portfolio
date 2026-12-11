import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export const EngineeringCard = ({
  image,
  category,
  title,
  description,
  link,
}) => {
  return (
    <Link
      to={link}
      className="group grid h-full grid-cols-1 gap-4 rounded-3xl border border-edge bg-card-inner p-2 shadow-small transition hover:-translate-y-0.5 hover:shadow-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:grid-cols-[minmax(0,3fr)_minmax(0,7fr)] sm:gap-5"
    >
      {/* Image: fills the row height on sm+ without making the card taller */}
      <div className="group relative aspect-video overflow-hidden rounded-2xl border border-line bg-page sm:aspect-auto sm:min-h-48">
        <img
          src={image}
          alt=""
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-in-out group-hover:scale-105 sm:absolute sm:inset-0"
        />
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-5 px-2 pb-2 sm:py-3 sm:pl-0 sm:pr-3">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 font-inter text-xs font-medium text-subtle sm:text-sm">
            <span className="size-2 shrink-0 rounded-full bg-accent" />
            <span>{category}</span>
          </div>

          <h2 className="line-clamp-3 font-inter text-lg font-bold leading-snug tracking-tight text-main md:text-xl">
            {title}
          </h2>

          <p className="line-clamp-3 font-inter text-sm leading-relaxed text-muted md:text-base">
            {description}
          </p>
        </div>

        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 font-inter text-sm font-semibold text-muted md:text-base">
            Explore Now
            <ArrowUpRight
              size={16}
              className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
          <span className="grid size-11 place-items-center rounded-full border-2 border-line bg-surface text-accent shadow-small transition group-hover:translate-x-1 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
};
