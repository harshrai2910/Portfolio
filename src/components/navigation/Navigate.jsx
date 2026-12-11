import { useLocation, Link } from "react-router-dom";

const links = [
  { path: "/", label: "ORIGIN" },
  { path: "/projects", label: "PROJECTS" },
  { path: "/engineering", label: "ENGINEERING" },
  { path: "/systems", label: "SYSTEMS" },
  { path: "/contact", label: "CONTACT" },
];

export const Navigate = () => {
  const { pathname } = useLocation();

  return links.map(({ path, label }) => (
    <Link
      key={path}
      to={path}
      className={`rounded-full px-5 py-3 tracking-wider transition-all ${
        pathname === path
          ? "bg-surface text-main shadow-small"
          : "text-muted hover:text-main"
      }`}
    >
      {label}
    </Link>
  ));
};
