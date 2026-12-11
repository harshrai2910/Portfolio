import { CircleLetterH } from "lucide-react";
import { Link } from "react-router-dom";

export const Logo = () => {
  return (
    <Link
      to="/"
      aria-label="Harsh, go to home page"
      className="flex items-center justify-center gap-2 font-roboto text-main"
    >
      <CircleLetterH size={40} strokeWidth={1} />
      <div>
        <p className="text-xl font-bold leading-tight tracking-widest">HARSH</p>
        <p className="text-[10px] font-medium uppercase leading-tight tracking-widest text-subtle">
          full-stack developer
        </p>
      </div>
    </Link>
  );
};
