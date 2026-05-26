import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "../common/Logo";

export default function Splash() {
  const [show, setShow] = useState(
    () => sessionStorage.getItem("tviSplashShown") !== "true",
  );
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => {
      sessionStorage.setItem("tviSplashShown", "true");
      setShow(false);
    }, 2200);
    return () => clearTimeout(t);
  }, [show]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0f0f0f]"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <Logo className="scale-125" />
          </motion.div>
          <div className="mt-10 h-1 w-72 overflow-hidden rounded-full bg-[#1a1a1a]">
            <motion.div
              className="h-full bg-yellow-300"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.35, delay: 0.35 }}
            />
          </div>
          <motion.p
            className="mt-4 text-sm uppercase tracking-[0.3em] text-zinc-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            Building India's Next Generation of Marketers.
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
