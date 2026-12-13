import { useLocation, Link } from "react-router-dom";
import { motion } from "motion/react";
import { House, FolderKanban, Wrench, Server, Mail } from "lucide-react";

const links = [
  { path: "/", label: "ORIGIN", icon: House },
  { path: "/projects", label: "PROJECTS", icon: FolderKanban },
  { path: "/engineering", label: "ENGINEERING", icon: Wrench },
  { path: "/systems", label: "SYSTEMS", icon: Server },
  { path: "/contact", label: "CONTACT", icon: Mail },
];

export const Navigate = ({ mobile = false }) => {
  const { pathname } = useLocation();

  return links.map(({ path, label, icon: Icon }) => {
    const isActive = pathname === path;

    return (
      <Link
        key={path}
        to={path}
        aria-current={isActive ? "page" : undefined}
        className={`relative transition-colors ${
          mobile
            ? "flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl py-2 text-[9px]"
            : "rounded-full px-5 py-3 tracking-wider"
        } ${isActive ? "text-main" : "text-muted hover:text-main"}`}
      >
        {isActive && (
          <motion.span
            layoutId={mobile ? "mobile-pill" : "desktop-pill"}
            className="absolute inset-0 bg-surface shadow-small"
            style={{ borderRadius: mobile ? 16 : 9999 }}
            transition={{ type: "spring", stiffness: 400, damping: 32 }}
          />
        )}
        {mobile && <Icon size={20} className="relative z-10" />}
        <span className="relative z-10">{label}</span>
      </Link>
    );
  });
};
