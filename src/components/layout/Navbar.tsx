import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { Link } from "react-router";
import { headerLinks } from "../../data/intro";
import { profile } from "../../data/portfolio";

function NavLinks({ onSelect }: { onSelect?: () => void }) {
  return headerLinks.map((item) => (
    <li key={item.id}>
      <Link to={`/#${item.id}`} onClick={onSelect} className="block py-2 text-muted transition-colors hover:text-accent">
        {item.label}
      </Link>
    </li>
  ));
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const initials = profile.name.split(" ").map((word) => word[0]).join("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/#home" onClick={close} className="flex items-center gap-3 font-semibold">
          <span aria-hidden className="grid size-9 place-items-center rounded-md bg-accent text-bg">{initials}</span>
          {profile.name}
        </Link>
        <ul className="hidden gap-7 md:flex"><NavLinks /></ul>
        <button type="button" className="p-2 md:hidden" onClick={() => setOpen(!open)}
          aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <HiXMark size={24} /> : <HiBars3 size={24} />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul id="mobile-menu" className="border-t border-border px-5 py-3 md:hidden"
            initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <NavLinks onSelect={close} />
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
