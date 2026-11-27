import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
          className="group fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/60 dark:border-white/10 bg-white/70 dark:bg-glass-dark/70 text-pink-600 dark:text-pink-300 shadow-xl shadow-pink-500/20 backdrop-blur-xl transition-all duration-300 hover:bg-pink-500 hover:text-white hover:border-pink-500 hover:-translate-y-1 hover:shadow-pink-500/40"
        >
          <span className="absolute inset-0 rounded-2xl bg-pink-500/0 transition-colors duration-300 group-hover:bg-pink-500/10" />
          <motion.span
            className="relative"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <FaArrowUp size={16} />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
