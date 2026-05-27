import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, NavLink } from "react-router-dom";
import Logo from "../common/Logo";
import Button from "../common/Button";
import { useEnroll } from "../../context/EnrollContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { openEnroll } = useEnroll();

  useEffect(() => {
    const on = () => setScrolled(scrollY > 40);
    addEventListener("scroll", on);
    return () => removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false); };
    addEventListener("resize", onResize);
    return () => removeEventListener("resize", onResize);
  }, []);

  const links = [
    ["/", "Home"],
    ["/about", "About Us"],
    ["/programs", "Programs"],
    ["/contact", "Contact Us"],
  ];

  const navLinks = links.map(([to, label]) => (
    <NavLink
      key={to}
      to={to}
      end={to === "/"}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `relative px-3 py-3 text-[15px] font-medium transition hover:text-yellow-300 min-h-[44px] flex items-center ${
          isActive ? "text-white" : "text-zinc-300"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <motion.span
              layoutId="nav-underline"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-300"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  ));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-in-out ${
        scrolled
          ? "border-zinc-800/50 bg-[#0f0f0f]/90 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 sm:h-24 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/">
          <Logo className="scale-[0.72] origin-left sm:scale-[0.82]" />
        </Link>
        <nav className="hidden items-center gap-1 md:flex">{navLinks}</nav>
        <div className="hidden md:block">
          <Button onClick={() => openEnroll()}>Enroll Now</Button>
        </div>

        <button
          className="relative flex h-11 w-11 items-center justify-center rounded-lg text-white transition hover:bg-zinc-800/60 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <motion.span
            className="absolute block"
            animate={open ? { opacity: 1, rotate: 0 } : { opacity: 0, rotate: -45 }}
            transition={{ duration: 0.2 }}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
              <line x1="3" y1="3" x2="19" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="19" y1="3" x2="3" y2="19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.span>
          <motion.span
            className="absolute block"
            animate={open ? { opacity: 0, rotate: 45 } : { opacity: 1, rotate: 0 }}
            transition={{ duration: 0.2 }}
          >
            <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
              <line x1="3" y1="6" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </motion.span>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="overflow-hidden border-t border-zinc-800/40 bg-[#0f0f0f]/95 backdrop-blur-xl md:hidden"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, delay: 0.06 }}
              className="px-4 pb-5 pt-2"
            >
              <div className="flex flex-col divide-y divide-zinc-800/50">{navLinks}</div>
              <div className="mt-4">
                <Button
                  className="w-full"
                  onClick={() => { setOpen(false); openEnroll(); }}
                >
                  Enroll Now
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
