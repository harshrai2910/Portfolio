import { useLocation } from "react-router-dom";
import { Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { DiGithubBadge } from "react-icons/di";
import { IoLogoLinkedin } from "react-icons/io";
import sectionData from "../../data/headerData";
import { UniversalHeader } from "../UniversalHeader";
import { Footer } from "../Footer";

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: "Draft a mail",
    href: "mailto:harsh.azm292005@gmail.com",
  },
  {
    icon: IoLogoLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/harsh-rai-842126333/",
    href: "https://www.linkedin.com/in/harsh-rai-842126333/",
  },
  {
    icon: DiGithubBadge,
    label: "GitHub",
    value: "github.com/harshrai2910",
    href: "https://github.com/harshrai2910",
  },
  { icon: MapPin, label: "Location", value: "Bengaluru, India" },
  { icon: Clock, label: "Response time", value: "Within 24 hours" },
];

export const ContactSection = () => {
  const { pathname } = useLocation();

  return (
    <>
      <section className="w-full px-2 sm:px-4">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
          <UniversalHeader
            data={sectionData.find((d) => d.path === pathname)}
          />

          {/* Intro card */}
          <div className="relative flex flex-col items-start gap-4 overflow-hidden rounded-4xl border-2 border-edge bg-card px-4 py-6 shadow-soft md:p-10">
            <div className="absolute top-0 right-0 h-20 w-20 bg-accent/60 blur-3xl" />

            <h2 className="relative font-inter text-3xl font-bold tracking-wide text-main sm:text-4xl">
              Let's work together
            </h2>
            <p className="relative max-w-2xl font-inter text-base text-muted sm:text-lg">
              Have a project in mind, a question, or just want to say hi? Reach
              out through any of the channels below and I'll get back to you.
            </p>

            <a
              href="mailto:harsh.azm292005@gmail.com"
              className="relative mt-2 flex items-center gap-4 rounded-full border-2 border-edge bg-surface p-1 pr-7 font-medium text-main shadow-soft transition-all hover:bg-hover"
            >
              <span className="rounded-full bg-accent p-3 text-on-accent">
                <Mail size={18} aria-hidden="true" />
              </span>
              Say hello
            </a>
          </div>

          {/* Contact cards */}
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {contactCards.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-accent text-on-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-roboto text-xs text-subtle">{label}</p>
                    <p className="truncate font-inter text-sm font-medium text-main">
                      {value}
                    </p>
                  </div>
                  {href && (
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-subtle transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  )}
                </>
              );

              const cardClass = `group flex items-center gap-4 rounded-4xl border-2 border-edge bg-card p-4 shadow-small transition duration-300 ${
                href ? "hover:-translate-y-0.5 hover:bg-hover" : ""
              }`;

              return (
                <li key={label} className="min-w-0">
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className={cardClass}
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={cardClass}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Footer />
    </>
  );
};
