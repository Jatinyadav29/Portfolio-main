import { Link } from "react-router";
import { PROFILE } from "../data";
import { scrollToId } from "../lib";

export default function Logo() {
  return (
    <Link
      to="/"
      onClick={() => scrollToId("top")}
      aria-label="Home"
      className="fixed top-5 left-5 z-50 grid size-7 place-items-center rounded-md font-serif text-xl italic leading-none text-fg"
    >
      {PROFILE.initials}
    </Link>
  );
}
