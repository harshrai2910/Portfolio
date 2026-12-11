import { Logo } from "./Logo";
import { Navigate } from "./Navigate";
import { ToggleMode } from "./ToggleMode";

export const Navbar = () => {
  return (
    <header className="fixed inset-x-0 top-2 z-50 flex justify-center px-2 sm:px-4">
      <nav
        aria-label="Main"
        className="relative flex w-full max-w-6xl items-center justify-between rounded-3xl border border-edge bg-card/70 p-1 text-main shadow-soft backdrop-blur-xl"
      >
        <Logo />

        {/* Links: hidden on mobile and tablet, shown from lg up */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-page p-1 font-roboto text-xs font-medium text-muted shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] lg:flex">
          <Navigate />
        </div>

        <ToggleMode />
      </nav>
    </header>
  );
};
