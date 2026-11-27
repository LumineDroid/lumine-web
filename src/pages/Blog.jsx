import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef, useLayoutEffect } from "react";
import {
  FaSearch,
  FaChevronDown,
  FaGithub,
  FaUser,
  FaCodeBranch,
  FaTimes,
  FaHistory,
  FaCalendarAlt,
} from "react-icons/fa";
import { CircularProgress } from "@mui/material";

const fade = {
  hidden: { opacity: 0, y: 12 },
  show: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 * i, duration: 0.4 },
  }),
};

const scaleUp = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

const slideInUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const getRepoLabel = (url) => {
  if (!url) return null;
  const match = url.match(/github\.com\/LumineDroid\/([^/]+)/);
  if (!match) return null;
  const repo = match[1];
  const map = {
    platform_frameworks_base: "frameworks/base",
    platform_frameworks_native: "frameworks/native",
    platform_packages_apps_Launcher3: "Launcher3",
    platform_packages_apps_LumineSettings: "LumineSettings",
    platform_vendor_lumine: "vendor/lumine",
  };
  return map[repo] || repo.replace(/^platform_/, "").replace(/_/g, "/");
};

const repoColor = (label) => {
  if (!label) return { bg: "bg-neutral-500/10", text: "text-neutral-500" };
  if (label.includes("base"))
    return { bg: "bg-pink-500/10", text: "text-pink-500" };
  if (label.includes("native"))
    return { bg: "bg-orange-500/10", text: "text-orange-500" };
  if (label.includes("Launcher"))
    return { bg: "bg-blue-500/10", text: "text-blue-500" };
  if (label.includes("LumineSettings"))
    return { bg: "bg-purple-500/10", text: "text-purple-500" };
  if (label.includes("vendor"))
    return { bg: "bg-green-500/10", text: "text-green-500" };
  return { bg: "bg-cyan-500/10", text: "text-cyan-500" };
};

const RELEASE_BRANCH = "bellflower";

const formatReleaseName = (branch) =>
  branch.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

const parseChangelogMdx = (content) => {
  const lines = content.split(/\r?\n/);
  const entries = [];
  let current = null;

  for (const line of lines) {
    const trimmed = line.trim();

    const dateMatch = trimmed.match(/^##\s+(\d{4}-\d{2}-\d{2})$/);
    if (dateMatch) {
      if (current) entries.push(current);
      current = { date: dateMatch[1], commits: [] };
      continue;
    }

    if (!current) continue;

    const commitMatch = trimmed.match(
      /^\[([a-f0-9]+)\]\((https?:\/\/[^)]+)\)\s+(.+?)\s+_\(by (.+?)\)_\s*$/
    );
    if (commitMatch) {
      const [, hash, url, message, author] = commitMatch;
      current.commits.push({
        hash,
        url,
        message,
        author,
        repo: getRepoLabel(url),
      });
    }
  }

  if (current) entries.push(current);
  return entries;
};

const formatDate = (dateStr) => {
  const m = dateStr.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return dateStr;
  return new Date(m[1], m[2] - 1, m[3]).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatTitleDate = (dateStr) => {
  const m = dateStr.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return dateStr;
  const d = new Date(m[1], m[2] - 1, m[3]);
  return d.toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
};

const entryYear = (dateStr) => (dateStr.match(/^(\d{4})/) || [])[1] || "";

const groupByYear = (entries) => {
  const years = {};
  for (const e of entries) {
    const y = entryYear(e.date);
    (years[y] = years[y] || []).push(e);
  }
  return Object.entries(years).sort((a, b) => b[0].localeCompare(a[0]));
};

const CommitRow = ({ commit, index }) => {
  const color = repoColor(commit.repo);
  return (
    <motion.a
      href={commit.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.015, duration: 0.25 }}
      className="group flex items-start gap-3 py-2.5 px-2 rounded-xl
                 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60
                 transition-all duration-200"
    >
      {/* Commit hash */}
      <span className="flex-shrink-0 font-mono text-xs text-neutral-400 dark:text-slate-500 mt-0.5 group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors">
        {commit.hash.slice(0, 7)}
      </span>

      <div className="flex-1 min-w-0">
        <p className="text-base text-neutral-800 dark:text-slate-200 leading-snug break-words group-hover:text-pink-600 dark:group-hover:text-pink-400 transition-colors">
          {commit.message}
        </p>
        <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
          {commit.repo && (
            <span
              className={`inline-flex items-center gap-1.5 text-sm px-2.5 py-0.5 rounded-full font-medium break-words max-w-full min-w-0 ${color.bg} ${color.text}`}
            >
              <FaCodeBranch className="text-sm flex-shrink-0" />
              {commit.repo}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 text-sm px-2.5 py-0.5 rounded-full font-medium break-words max-w-full min-w-0 bg-white/80 dark:bg-slate-500/15 border border-neutral-200/70 dark:border-white/10 text-neutral-500 dark:text-slate-400">
            <FaUser className="text-sm flex-shrink-0" />
            <span className="break-words">{commit.author}</span>
          </span>
        </div>
      </div>

      <FaGithub className="flex-shrink-0 text-neutral-300 dark:text-neutral-600 group-hover:text-pink-500 dark:group-hover:text-pink-400 transition-colors mt-1 text-xl" />
    </motion.a>
  );
};

const VISIBLE_COMMITS = 5;

const ChangelogCard = ({ entry }) => {
  const [expanded, setExpanded] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [contentHeight, setContentHeight] = useState(0);
  const contentRef = useRef(null);
  const count = entry.commits.length;

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const update = () => setContentHeight(el.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    let fontsReady = null;
    if (document.fonts && document.fonts.ready) {
      fontsReady = document.fonts.ready.then(update);
    }
    return () => {
      ro.disconnect();
      if (fontsReady && fontsReady.cancel) fontsReady.cancel();
    };
  }, []);

  const repos = [...new Set(entry.commits.map((c) => c.repo).filter(Boolean))];
  const visibleCommits = showAll ? entry.commits : entry.commits.slice(0, VISIBLE_COMMITS);
  const hiddenCount = count - VISIBLE_COMMITS;

  return (
    <motion.div
      variants={scaleUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-40px" }}
      className="group relative rounded-2xl
                 bg-white/80 dark:bg-glass-dark/55
                 backdrop-blur-xl border border-white/50 dark:border-white/10
                 shadow-lg shadow-pink-500/5
                 hover:shadow-2xl dark:hover:shadow-pink-500/10
                 transition-all duration-300"
    >
      {/* Top gradient accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-2xl" />

      <div className="p-5 sm:p-6">
        {/* Header row */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-between gap-3 text-left"
        >
          {/* Changelog icon + date title */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex-shrink-0 w-12 h-12 rounded-2xl
                            bg-pink-500/15 dark:bg-pink-500/20
                            border border-pink-500/25 dark:border-pink-500/30
                            flex items-center justify-center
                            text-pink-600 dark:text-pink-400">
              <FaHistory className="text-xl" />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="block text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-tight truncate">
                  {formatTitleDate(entry.date)}
                </span>
                <span className="flex-shrink-0 inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/20 dark:border-pink-500/30 text-pink-600 dark:text-pink-400">
                  <FaCodeBranch className="text-[10px]" />
                  {formatReleaseName(RELEASE_BRANCH)}
                </span>
              </div>
            </div>
          </div>

          {/* Expand icon */}
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0 w-7 h-7 rounded-lg
                       bg-pink-500/10
                       dark:bg-pink-500/20
                       flex items-center justify-center
                       group-hover:bg-pink-500/20
                       transition-all"
          >
            <FaChevronDown className="text-pink-500 dark:text-pink-400 text-xs" />
          </motion.div>
        </button>

        {/* Commit list */}
        <motion.div
          animate={{ height: expanded ? contentHeight + 4 : 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="overflow-hidden"
          aria-hidden={!expanded}
        >
          <div ref={contentRef} className="pb-1">
            {/* Repo tag chips */}
            {repos.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap mt-4">
                {repos.map((r) => {
                  const c = repoColor(r);
                  return (
                    <span
                      key={r}
                      className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${c.bg} ${c.text}`}
                    >
                      <FaCodeBranch className="text-[10px]" />
                      {r}
                    </span>
                  );
                })}
              </div>
            )}

            <div className="mt-3 border-t border-neutral-100 dark:border-neutral-800 pt-3 space-y-0.5">
              {visibleCommits.map((commit, i) => (
                <CommitRow key={commit.hash} commit={commit} index={i} />
              ))}
            </div>

            {count > VISIBLE_COMMITS && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAll((v) => !v);
                }}
                className="mt-2 text-sm font-medium text-pink-600 dark:text-pink-400 hover:text-pink-700 dark:hover:text-pink-300 transition-colors"
              >
                {showAll ? "Show less" : `Show ${hiddenCount} more changes`}
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Blog = () => {
  const [allEntries, setAllEntries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let mounted = true;

    const fetchChangelog = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          "https://raw.githubusercontent.com/LumineDroid/cl_gen/refs/heads/main/changelogs.mdx",
          { signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        const parsed = parseChangelogMdx(text);
        if (mounted) {
          setAllEntries(parsed);
          setFiltered(parsed);
          setAvailableDates(parsed.map((e) => e.date));
          setError(null);
        }
      } catch (err) {
        if (signal.aborted) return;
        setError(err.message);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchChangelog();
    return () => {
      mounted = false;
      controller.abort();
    };
  }, []);

  useEffect(() => {
    let result = allEntries;
    if (selectedDate) {
      result = result.filter((e) => e.date === selectedDate);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (e) =>
          e.date.includes(q) ||
          e.commits.some(
            (c) =>
              c.message.toLowerCase().includes(q) ||
              c.author.toLowerCase().includes(q) ||
              c.hash.startsWith(q) ||
              (c.repo && c.repo.toLowerCase().includes(q))
          )
      );
    }
    setFiltered(result);
  }, [searchQuery, selectedDate, allEntries]);

  const totalCommits = allEntries.reduce((s, e) => s + e.commits.length, 0);
  const hasFilters = searchQuery || selectedDate;

  return (
    <div className="min-h-screen pt-2 sm:pt-4 px-4 sm:px-6 md:px-10 lg:px-20 text-gray-900 dark:text-gray-100 transition-colors">
      <div className="max-w-7xl mx-auto w-full">

        {/* Stats row */}
        {!loading && !error && allEntries.length > 0 && (
          <motion.div
            variants={slideInUp}
            initial="hidden"
            animate="show"
            className="grid grid-cols-3 gap-3 sm:gap-4 mb-8 sm:mb-12"
          >
            {[
              { label: "Total Commits", value: totalCommits, color: "text-pink-600 dark:text-pink-400" },
              { label: "Release Dates", value: availableDates.length, color: "text-purple-600 dark:text-purple-400" },
              { label: "Active Since", value: "2026", color: "text-blue-600 dark:text-blue-400" },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className="rounded-2xl p-4 text-center
                           bg-white/80 dark:bg-glass-dark/55
                           backdrop-blur-xl border border-white/50 dark:border-white/10
                           shadow-lg shadow-pink-500/5"
              >
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-xs text-neutral-500 dark:text-slate-400 mt-1">{label}</p>
              </div>
            ))}
          </motion.div>
        )}

        {/* Search & Filter */}
        {!loading && !error && allEntries.length > 0 && (
          <motion.section
            variants={slideInUp}
            initial="hidden"
            animate="show"
            className="mb-6 sm:mb-8"
          >
            <div className="rounded-3xl bg-white/70 dark:bg-glass-dark/50 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-lg shadow-pink-500/5 p-4">
              <div className="flex flex-col sm:flex-row gap-2">
                <label className="flex-1 flex items-center gap-2.5 h-11 px-3.5 rounded-xl
                                  bg-white/70 dark:bg-white/5 border border-white/60 dark:border-white/10
                                  focus-within:border-pink-400 dark:focus-within:border-pink-500/60
                                  transition-colors duration-200 cursor-text">
                  <FaSearch className="text-sm text-slate-400 dark:text-slate-500 flex-shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search commits, authors, repos..."
                    className="w-full bg-transparent outline-none text-sm text-slate-800 dark:text-slate-100
                              placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-slate-400 dark:text-slate-500 hover:text-pink-500 dark:hover:text-pink-400 transition-colors flex-shrink-0"
                      aria-label="Clear search"
                    >
                      <FaTimes className="text-xs" />
                    </button>
                  )}
                </label>

                <div className="relative sm:w-48 flex-shrink-0">
                  <FaCalendarAlt className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-sm pointer-events-none" />
                  <select
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full h-11 pl-9 pr-9 appearance-none rounded-xl
                              bg-white/70 dark:bg-white/5 border border-white/60 dark:border-white/10
                              text-sm font-medium text-slate-700 dark:text-slate-200
                              cursor-pointer focus:outline-none focus:border-pink-400 dark:focus:border-pink-500/60
                              transition-colors duration-200"
                  >
                    <option value="">All Dates</option>
                    {availableDates.map((d) => (
                      <option key={d} value={d}>
                        {formatDate(d)}
                      </option>
                    ))}
                  </select>
                  <FaChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 text-[10px] pointer-events-none" />
                </div>

                <AnimatePresence>
                  {hasFilters && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => { setSearchQuery(""); setSelectedDate(""); }}
                      className="h-11 px-3.5 rounded-xl flex items-center justify-center gap-1.5
                                 bg-white/70 dark:bg-glass-dark/60 border border-white/60 dark:border-white/10
                                 text-slate-600 dark:text-slate-300 text-sm font-medium whitespace-nowrap
                                 hover:border-red-300 dark:hover:border-red-500/40
                                 transition-all"
                    >
                      <FaTimes />
                      Clear
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {hasFilters && (
                <motion.p
                  variants={fade}
                  initial="hidden"
                  animate="show"
                  className="text-xs text-neutral-500 dark:text-slate-400 mt-3 pl-1"
                >
                  {filtered.length} date{filtered.length !== 1 ? "s" : ""} ·{" "}
                  {filtered.reduce((s, e) => s + e.commits.length, 0)} commits
                </motion.p>
              )}
            </div>
          </motion.section>
        )}

        {/* Content */}
        <section className="mb-20">
          {loading && (
            <div className="flex items-center justify-center gap-3 py-20">
              <CircularProgress size={24} color="primary" />
              <span className="text-neutral-500 dark:text-slate-400">
                Fetching changelogs...
              </span>
            </div>
          )}

          {error && (
            <motion.div
              variants={slideInUp}
              initial="hidden"
              animate="show"
              className="p-6 rounded-2xl bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/40"
            >
              <p className="text-red-600 dark:text-red-400 text-sm">
                <span className="font-bold">Error:</span> {error}
              </p>
            </motion.div>
          )}

          {!loading && !error && filtered.length === 0 && (
            <motion.div
              variants={slideInUp}
              initial="hidden"
              animate="show"
              className="p-8 rounded-2xl text-center
                         bg-white/80 dark:bg-glass-dark/55
                         backdrop-blur-xl border border-white/50 dark:border-white/10
                         shadow-lg shadow-pink-500/5"
            >
              <p className="text-neutral-500 dark:text-slate-400 text-sm">
                {hasFilters
                  ? "No commits match your search. Try adjusting filters."
                  : "No changelogs found."}
              </p>
            </motion.div>
          )}

          {!loading && !error && filtered.length > 0 && (
            <div className="space-y-10">
              {groupByYear(filtered).map(([year, entries]) => (
                <section key={year}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className="inline-flex items-center justify-center h-9 min-w-9 px-3 rounded-xl bg-pink-500/10 dark:bg-pink-500/15 border border-pink-500/20 dark:border-pink-500/30 text-lg font-bold text-pink-600 dark:text-pink-400">
                      {year}
                    </span>
                    <span className="h-px flex-1 bg-pink-200/70 dark:bg-white/10" />
                    <span className="text-xs px-2.5 py-1 rounded-full bg-white/80 dark:bg-glass-dark/60 border border-white/60 dark:border-white/10 text-slate-500 dark:text-slate-400 font-medium">
                      {entries.length} build{entries.length !== 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="flex flex-col gap-4 sm:gap-6">
                    {entries.map((entry) => (
                      <ChangelogCard key={entry.date} entry={entry} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Blog;

