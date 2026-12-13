import { motion } from "motion/react";
import { Logo } from "./Logo";
import { Navigate } from "./Navigate";
import { ToggleMode } from "./ToggleMode";

export const Navbar = () => {
  return (
    <>
      <header className="fixed inset-x-0 top-2 z-50 flex justify-center px-2 sm:px-4">
        <nav
          aria-label="Main"
          className="relative flex w-full max-w-6xl items-center justify-between rounded-3xl border border-edge bg-card/70 p-1 text-main shadow-soft backdrop-blur-xl"
        >
          <Logo />

          {/* Desktop links */}
          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-page p-1 font-roboto text-xs font-medium text-muted shadow-[inset_0_2px_4px_rgba(0,0,0,0.1)] lg:flex">
            <Navigate />
          </div>

          <ToggleMode />
        </nav>
      </header>

      {/* Mobile bottom bar: must stay outside <header> */}
      <motion.nav
        layoutRoot
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-50 flex border-t border-edge bg-card/80 px-1 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] font-roboto backdrop-blur-xl md:hidden"
      >
        <Navigate mobile />
      </motion.nav>
    </>
  );
};
