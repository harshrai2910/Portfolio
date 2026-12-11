import { CircleLetterH } from "lucide-react";
import { Link } from "react-router-dom";
import { IoLogoLinkedin } from "react-icons/io";
import { DiGithubBadge } from "react-icons/di";
import { TbBrandLeetcode } from "react-icons/tb";

const links = [
  { label: "Origin", to: "/" },
  { label: "Projects", to: "/projects" },
  { label: "Engineering", to: "/engineering" },
  { label: "Systems", to: "/systems" },
  { label: "Contact", to: "/contact" },
];

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/harsh-rai-842126333/",
    icon: IoLogoLinkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/harshrai2910",
    icon: DiGithubBadge,
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Harsh_rai_2025/",
    icon: TbBrandLeetcode,
  },
];

const heading =
  "mb-4 flex items-center gap-3 font-roboto text-xs font-medium tracking-widest text-subtle";

export const Footer = () => {
  return (
    <footer className="w-full px-2 pb-4 sm:px-4">
      <div className="mx-auto w-full max-w-6xl rounded-3xl border-2 border-edge bg-card p-6 shadow-soft md:p-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          {/* Brand */}
          <div className="space-y-4">
            <CircleLetterH className="text-main" />
            <p className="max-w-xs font-inter text-sm leading-relaxed text-muted">
              I build full-stack web apps, with a soft spot for the backend.
            </p>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-roboto text-xs font-medium tracking-wider text-main">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              OPEN TO WORK
            </span>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <p className={heading}>
              <span className="h-0.5 w-5 rounded-full bg-accent" />
              NAVIGATE
            </p>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="font-roboto text-xs font-semibold uppercase tracking-widest text-main transition hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials */}
          <div>
            <p className={heading}>
              <span className="h-0.5 w-5 rounded-full bg-accent" />
              CONNECT
            </p>
            <div className="flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full bg-surface text-main shadow-small transition hover:-translate-y-0.5 hover:bg-hover hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <Icon className="size-5" />
                </a>
              ))}
            </div>
            <a
              href="mailto:harsh.azm292005@gmail.com"
              className="mt-4 inline-block font-inter text-sm text-muted transition hover:text-accent"
            >
              harsh.azm292005@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex justify-center border-t border-line pt-6">
          <p className="font-roboto text-xs tracking-wider text-muted">
            &copy; {new Date().getFullYear()} HARSH RAI. BUILT WITH REACT &amp;
            TAILWIND.
          </p>
        </div>
      </div>
    </footer>
  );
};
