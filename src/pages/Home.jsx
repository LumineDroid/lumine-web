import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTelegram,
  FaCodeBranch,
  FaShieldAlt,
  FaCogs,
  FaDownload,
  FaUserTie,
  FaArrowRight,
  FaGithub,
} from "react-icons/fa";
import ScreenshotShowcase from "../components/ScreenshotShowcase";

const fade = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.4 },
  }),
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

const features = [
  {
    icon: FaCodeBranch,
    title: "Source-Based",
    desc: "Built directly from AOSP with optimizations, keeping modifications minimal and readable.",
    iconColor: "text-pink-600 dark:text-pink-400",
  },
  {
    icon: FaShieldAlt,
    title: "Stability & Security",
    desc: "Prioritizes stability, upstream fixes, and timely security patch integration.",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    icon: FaCogs,
    title: "Minimal & Clean",
    desc: "No unnecessary features or UI clutter. Focused on real-world daily usage.",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
];

const philosophy = [
  "Minimal changes over AOSP",
  "Readable and maintainable source code",
  "No unnecessary features or UI clutter",
  "Focused on real-world daily usage",
  "Regular security updates",
  "Community-driven development",
];

// Full size illustration for hero
const AnimatedIllustration = () => {
  const floatingVariants = {
    animate: {
      y: [0, -15, 0],
      transition: { duration: 3, repeat: Infinity, ease: "easeInOut" },
    },
  };

  const rotateVariants = {
    animate: {
      rotate: [0, 360],
      transition: { duration: 30, repeat: Infinity, ease: "linear" },
    },
  };

  const floatingIcon = (delay) => ({
    animate: {
      y: [0, -12, 0],
      rotate: [0, 8, -8, 0],
    },
    transition: { duration: 4, repeat: Infinity, delay, ease: "easeInOut" },
  });

  const glassChip =
    "backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-xl shadow-pink-500/10";

  return (
    <motion.div
      className="relative w-full h-48 sm:h-64 md:h-80 lg:h-96 flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background blobs — theme-aware palette */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        animate={rotateVariants.animate}
        transition={rotateVariants.transition}
      >
        <div className="absolute w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 bg-pink-500/20 dark:bg-pink-500/25 rounded-full blur-3xl" />
        <div className="absolute w-36 h-36 sm:w-48 sm:h-48 md:w-60 md:h-60 -translate-x-20 translate-y-8 bg-purple-400/15 dark:bg-purple-400/20 rounded-full blur-3xl" />
        <div className="absolute w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 translate-x-24 -translate-y-6 bg-cyan-400/15 dark:bg-cyan-400/20 rounded-full blur-3xl" />
      </motion.div>

      {/* Main Glass Phone */}
      <motion.div className="relative z-10" animate={floatingVariants.animate}>
        <div className="relative w-24 h-48 sm:w-28 sm:h-56 md:w-32 md:h-64 lg:w-40 lg:h-80 bg-white/70 dark:bg-glass-dark/50 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl shadow-pink-500/20 border-4 sm:border-8 border-white/60 dark:border-white/10 overflow-hidden flex-shrink-0">
          {/* Phone Screen */}
          <div className="absolute inset-1.5 sm:inset-2 rounded-xl sm:rounded-2xl flex flex-col items-center justify-center gap-2 sm:gap-4 bg-pink-50 dark:bg-slate-950/40">
            {/* ROM core symbol */}
            <motion.div
              className="relative"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-6 h-6 sm:w-9 sm:h-9 rounded-full bg-pink-500 flex items-center justify-center">
                <FaCodeBranch className="text-white text-[10px] sm:text-sm" />
              </div>
              <div className="absolute -inset-1.5 rounded-full border border-pink-400/50 animate-ping" />
            </motion.div>

            <div className="w-12 h-1 sm:w-20 sm:h-1.5 bg-pink-400 rounded-full" />
            <div className="w-8 h-1 sm:w-14 sm:h-1 bg-purple-400/70 rounded-full" />
            <div className="w-10 h-1 sm:w-16 sm:h-1 bg-cyan-400/70 rounded-full" />
          </div>

          {/* Notch */}
          <div className="absolute top-1 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-3 sm:h-5 bg-black/30 dark:bg-white/10 rounded-b-lg z-20" />
        </div>
      </motion.div>

      {/* Floating glass icon chips */}
      <motion.div
        className={`absolute top-8 left-4 sm:top-12 sm:left-8 md:top-16 md:left-12 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-glass-dark/60 text-pink-600 dark:text-pink-300 flex items-center justify-center ${glassChip} flex-shrink-0 z-20`}
        animate={floatingIcon(0.2).animate}
        transition={floatingIcon(0.2).transition}
      >
        <FaCodeBranch className="text-base sm:text-lg md:text-xl" />
      </motion.div>

      <motion.div
        className={`absolute bottom-8 right-4 sm:bottom-12 sm:right-8 md:bottom-16 md:right-12 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-glass-dark/60 text-purple-600 dark:text-purple-300 flex items-center justify-center ${glassChip} flex-shrink-0 z-20`}
        animate={floatingIcon(0.4).animate}
        transition={floatingIcon(0.4).transition}
      >
        <FaShieldAlt className="text-base sm:text-lg md:text-xl" />
      </motion.div>

      <motion.div
        className={`absolute top-16 sm:top-24 md:top-32 right-4 sm:right-8 md:right-12 w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-glass-dark/60 text-cyan-600 dark:text-cyan-300 flex items-center justify-center ${glassChip} flex-shrink-0 z-20`}
        animate={floatingIcon(0.3).animate}
        transition={floatingIcon(0.3).transition}
      >
        <FaCogs className="text-base sm:text-lg md:text-xl" />
      </motion.div>
    </motion.div>
  );
};

const Home = () => {
  const [mounted, setMounted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen pt-2 sm:pt-4 px-4 sm:px-6 md:px-10 lg:px-20 text-gray-900 dark:text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto w-full">
        {/* Hero Section */}
        <section className="mb-16 sm:mb-24 lg:mb-28 pt-8 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              animate="show"
              className="space-y-6 sm:space-y-8 order-2 lg:order-1"
            >
              <motion.div variants={fade} custom={1}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-pink-600 dark:text-pink-400 leading-tight">
                  LumineDroid
                </h1>
              </motion.div>

              <motion.p
                variants={fade}
                custom={2}
                className="text-base sm:text-lg md:text-xl text-gray-600 dark:text-slate-400 
                                           leading-relaxed"
              >
                A clean, stable, and secure Android custom ROM built from AOSP.
                Minimal modifications, maximum stability. Open source,
                community-driven, and built for the future.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={fade}
                custom={3}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 w-full sm:w-auto"
              >
                <motion.button
                  onClick={() => navigate("/download")}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl
                                               bg-pink-600 text-white font-semibold text-sm sm:text-base
                                               shadow-lg hover:shadow-2xl hover:shadow-pink-600/50
                                               transition-all duration-300 relative overflow-hidden flex-shrink-0 w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                    <FaDownload className="text-base" />
                    <span>Download ROM</span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-pink-600"
                    initial={{ x: "100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ zIndex: 0 }}
                  />
                </motion.button>

                <motion.a
                  href="https://t.me/LumineDroidChat/3579"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl
                                               bg-white/70 dark:bg-white/10 text-pink-600 dark:text-white
                                               font-semibold text-sm sm:text-base border border-white/70 dark:border-white/20
                                               shadow-lg hover:shadow-2xl hover:bg-white dark:hover:bg-white/20
                                               hover:border-pink-300 dark:hover:border-white/30
                                               transition-all duration-300 flex-shrink-0 w-full sm:w-auto"
                >
                  <span className="relative z-10 flex items-center gap-2 whitespace-nowrap">
                    <FaUserTie className="text-base" />
                    <span>Apply Maintainer</span>
                  </span>
                </motion.a>
              </motion.div>
            </motion.div>

            {/* Right Illustration */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="show"
              className="order-1 lg:order-2 w-full flex justify-center"
            >
              {mounted && <AnimatedIllustration />}
            </motion.div>
          </div>
        </section>

        {/* Core Features */}
        <section className="mb-16 sm:mb-24 lg:mb-28">
          <motion.h2
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-12 lg:mb-16 text-center"
          >
            Core Features
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  variants={scaleUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  custom={i}
                  whileHover={{ y: -6 }}
                  className="group relative rounded-2xl p-6 sm:p-8
                                               bg-white/75 dark:bg-glass-dark/50
                                               backdrop-blur-xl border border-white/50 dark:border-white/10
                                               shadow-lg shadow-pink-500/5
                                               hover:shadow-2xl dark:hover:shadow-pink-500/10
                                               transition-all duration-300"
                >
                  {/* Icon chip */}
                  <div className="mb-5 w-12 h-12 rounded-xl bg-white/70 dark:bg-white/10 border border-white/60 dark:border-white/10 flex items-center justify-center">
                    <Icon className={`text-xl ${feature.iconColor}`} />
                  </div>

                  <h3 className="font-semibold text-lg text-slate-900 dark:text-white mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <ScreenshotShowcase />

        {/* Project Philosophy */}
        <section className="mb-16 sm:mb-24 lg:mb-28">
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/75 dark:bg-glass-dark/50 backdrop-blur-xl
                                   border border-white/50 dark:border-white/10
                                   rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16
                                   shadow-xl shadow-pink-500/5 relative overflow-hidden"
          >
            {/* Background Animation */}
            <div className="absolute inset-0 bg-pink-500/5" />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 sm:mb-10 lg:mb-12 text-center">
                Project Philosophy
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {philosophy.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fade}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    custom={i}
                    className="flex items-start gap-3 sm:gap-4 group p-3 sm:p-4 rounded-xl transition-colors duration-300"
                  >
                    <motion.div
                      className="flex-shrink-0 w-5 sm:w-6 h-5 sm:h-6 rounded-full 
                                                        bg-pink-500 
                                                        flex items-center justify-center mt-0.5 sm:mt-1
                                                        group-hover:scale-125 transition-transform"
                    >
                      <svg
                        className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </motion.div>
                    <span className="text-sm sm:text-base text-gray-700 dark:text-slate-300 font-medium leading-relaxed">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Credits */}
        <section className="mb-16 sm:mb-24 lg:mb-28">
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl
                                   border border-white/50 dark:border-white/10
                                   rounded-3xl p-6 sm:p-8 md:p-12
                                   shadow-lg shadow-pink-500/5 hover:shadow-xl transition-all duration-300"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                ❤️
              </motion.span>
              <span>Credits</span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-slate-400 leading-relaxed">
              LumineDroid is made possible thanks to the Android Open Source
              Project (AOSP), CodeLinaro, and contributions from the vibrant
              open-source Android development community. Special thanks to all
              maintainers and contributors who make this project a reality.
            </p>
          </motion.div>
        </section>

        {/* Community CTA */}
        <section className="mb-8 sm:mb-12 lg:mb-16">
          <motion.div
            variants={scaleUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white/75 dark:bg-glass-dark/50 backdrop-blur-xl
                                   border border-white/50 dark:border-white/10
                                   rounded-3xl p-6 sm:p-8 md:p-12 lg:p-16 text-center
                                   shadow-xl shadow-pink-500/10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-pink-500/5" />

            <motion.div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 sm:mb-6">
                Join Our Community
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-8 sm:mb-10 lg:mb-12 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                Contribute to LumineDroid, report issues, get support. Be part
                of something great!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
                <motion.a
                  href="https://t.me/LumineDroidChat"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5
                                               rounded-xl bg-white text-pink-600
                                               font-bold text-sm sm:text-base shadow-lg hover:shadow-2xl
                                               transition-all duration-300 whitespace-nowrap"
                >
                  <FaTelegram className="text-base sm:text-xl" />
                  <span>Telegram</span>
                </motion.a>

                <motion.a
                  href="https://github.com/LumineDroid"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5
                                               rounded-xl bg-white/70 dark:bg-white/10 text-pink-600 dark:text-white
                                               font-semibold text-sm sm:text-base border border-white/70 dark:border-white/20
                                               shadow-lg hover:shadow-2xl hover:bg-white dark:hover:bg-white/20
                                               transition-all duration-300 whitespace-nowrap"
                >
                  <FaGithub className="text-base sm:text-xl" />
                  <span>GitHub</span>
                  <FaArrowRight className="text-sm sm:text-base" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Home;
