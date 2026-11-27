import { useState, useEffect, useMemo } from "react";
import {
    FaSearch,
    FaMicrochip,
    FaFilter,
    FaTimes
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { OutlinedInput, InputAdornment, CircularProgress } from "@mui/material";
import DownloadButtonWithVariant from "./DownloadButtonWithVariant";
import { btnPrimary } from "../lib/ui";

const easeOut = [0.22, 1, 0.36, 1];
const spring = { type: "spring", stiffness: 180, damping: 24 };

const Download = () => {
    const [devices, setDevices] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedBrand, setSelectedBrand] = useState("All");
    const [brands, setBrands] = useState(["All"]);
    const [loading, setLoading] = useState(true);
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        const { signal } = controller;
        let mounted = true;

        const run = async () => {
            await fetchDevices(signal);
            if (!mounted) controller.abort();
        };
        run();

        return () => {
            mounted = false;
            controller.abort();
        };
    }, []);

    const fetchDevices = async (signal) => {
        try {
            setLoading(true);
            const response = await fetch(
                "https://raw.githubusercontent.com/LumineDroid-Devices/official_devices/refs/heads/bellflower/devices.json",
                { signal }
            );
            const data = await response.json();

            const flatDevices = [];
            Object.keys(data).forEach(brand => {
                const brandDevices = Array.isArray(data[brand])
                    ? data[brand]
                    : [];
                brandDevices.forEach(device => {
                    flatDevices.push({
                        ...device,
                        brand,
                        image: `https://github.com/LumineDroid-Devices/official_devices/raw/refs/heads/bellflower/assets/devices/${device.codename}.webp`
                    });
                });
            });

            setDevices(flatDevices);
            setBrands(["All", ...new Set(flatDevices.map(d => d.brand))]);
        } catch (error) {
            if (signal?.aborted) return;
            console.error("Error loading devices:", error);
        } finally {
            setLoading(false);
        }
    };

    const filtered = useMemo(
        () =>
            devices.filter(
                d =>
                    (selectedBrand === "All" || d.brand === selectedBrand) &&
                    (d.name.toLowerCase().includes(search.toLowerCase()) ||
                        d.codename.toLowerCase().includes(search.toLowerCase()))
            ),
        [devices, selectedBrand, search]
    );

    if (loading) {
        return (
            <div className="min-h-screen pt-20 pb-12 flex items-center justify-center">
                <div className="flex flex-col items-center gap-4 px-10 py-8 rounded-3xl bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-xl shadow-pink-500/10">
                    <CircularProgress size={52} thickness={4} color="primary" />
                    <p className="text-slate-700 dark:text-slate-300 text-lg font-semibold">
                        Loading devices
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Search and Filter Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mb-6 lg:mb-8"
                >
                    <div className="rounded-3xl bg-white/70 dark:bg-glass-dark/50 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-lg shadow-pink-500/5 p-4 sm:p-5">
                        {/* Top row: search + count */}
                        <div className="flex items-center gap-3 flex-wrap">
                            <div className="relative flex-1 min-w-[220px]">
                                <OutlinedInput
                                    fullWidth
                                    placeholder="Search device or codename..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    startAdornment={
                                        <InputAdornment position="start">
                                            <FaSearch size={16} />
                                        </InputAdornment>
                                    }
                                    endAdornment={
                                        search && (
                                            <InputAdornment position="end">
                                                <button
                                                    onClick={() => setSearch("")}
                                                    aria-label="Clear search"
                                                    className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                                                >
                                                    <FaTimes className="text-sm text-slate-400 dark:text-slate-500" />
                                                </button>
                                            </InputAdornment>
                                        )
                                    }
                                />
                            </div>

                            <span className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-pink-500/10 dark:bg-pink-500/15 text-xs font-semibold text-pink-600 dark:text-pink-300 border border-pink-500/15 dark:border-pink-500/25">
                                {filtered.length} / {devices.length}
                            </span>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-pink-200/50 dark:bg-white/10 my-4"></div>

                        {/* Filter row */}
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                            <div className="flex items-center gap-2">
                                <FaFilter className="text-xs text-slate-400 dark:text-slate-500" />
                                <h3 className="text-sm font-medium text-slate-600 dark:text-slate-300">
                                    Brand
                                </h3>
                            </div>

                            {/* Mobile toggle */}
                            <button
                                onClick={() => setShowFilters(!showFilters)}
                                className="xl:hidden inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/80 dark:bg-glass-dark/60 border border-white/60 dark:border-white/10 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-pink-300 dark:hover:border-pink-500/30 transition-colors"
                            >
                                {showFilters ? (
                                    <FaTimes size={11} />
                                ) : (
                                    <FaFilter size={11} />
                                )}
                                {showFilters ? "Hide" : "Filter"}
                            </button>
                        </div>

                        {/* Brand pills — mobile (collapsible) */}
                        <AnimatePresence>
                            {showFilters && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="overflow-hidden xl:hidden"
                                >
                                    <div className="flex flex-wrap gap-2 pt-3">
                                        {brands.map((brand, i) => (
                                            <motion.button
                                                key={brand}
                                                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                transition={{ delay: i * 0.035, duration: 0.35, ease: easeOut }}
                                                whileTap={{ scale: 0.94 }}
                                                onClick={() => setSelectedBrand(brand)}
                                                className={`rounded-full px-4 py-1.5 text-sm transition-shadow duration-300 ${selectedBrand === brand
                                                        ? "bg-pink-500 text-white shadow-md shadow-pink-500/25"
                                                        : "bg-white/80 dark:bg-glass-dark/60 text-slate-600 dark:text-slate-300 border border-white/60 dark:border-white/10 hover:border-pink-300 dark:hover:border-pink-500/30"
                                                    }`}
                                            >
                                                {brand}
                                            </motion.button>
                                        ))}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Brand pills — desktop always visible */}
                        <div className="hidden xl:flex flex-wrap gap-2 pt-3">
                            {brands.map((brand, i) => (
                                <motion.button
                                    key={brand}
                                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ delay: i * 0.035, duration: 0.35, ease: easeOut }}
                                    whileTap={{ scale: 0.94 }}
                                    onClick={() => setSelectedBrand(brand)}
                                    className={`rounded-full px-4 py-1.5 text-sm transition-shadow duration-300 ${selectedBrand === brand
                                            ? "bg-pink-500 text-white shadow-md shadow-pink-500/25"
                                            : "bg-white/80 dark:bg-glass-dark/60 text-slate-600 dark:text-slate-300 border border-white/60 dark:border-white/10 hover:border-pink-300 dark:hover:border-pink-500/30"
                                        }`}
                                >
                                    {brand}
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Device Grid */}
                {filtered.length > 0 ? (
                    <motion.div
                        layout
                        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6"
                    >
                        <AnimatePresence mode="popLayout">
                            {filtered.map((device, index) => (
                                <motion.div
                                    key={`${device.brand}-${device.codename}`}
                                    layout
                                    initial={{ opacity: 0, y: 28, scale: 0.96 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -16, scale: 0.96 }}
                                    transition={{
                                        y: { duration: 0.45, ease: easeOut },
                                        opacity: { duration: 0.35 },
                                        scale: { duration: 0.4, ease: easeOut },
                                        delay: Math.min(index * 0.05, 0.4)
                                    }}
                                    whileHover={{ y: -6, transition: spring }}
                                    className="group relative h-full transform-gpu will-change-transform"
                                >
                                    {/* Card */}
                                    <div className="relative h-full flex flex-col rounded-3xl overflow-hidden bg-white/75 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-lg shadow-pink-500/5 hover:shadow-2xl hover:shadow-pink-500/10 dark:hover:shadow-pink-500/20 transition-shadow duration-500">
                                        {/* Image */}
                                        <div className="relative h-48 sm:h-52 bg-white/40 dark:bg-glass-dark/40 flex items-center justify-center">
                                            <img
                                                src={device.image}
                                                alt={device.name}
                                                loading="lazy"
                                                decoding="async"
                                                className="max-h-40 max-w-[88%] object-contain transition-transform duration-700 ease-out group-hover:scale-105"
                                                onError={e => {
                                                    e.target.src =
                                                        "https://via.placeholder.com/200x200?text=" +
                                                        encodeURIComponent(
                                                            device.codename
                                                        );
                                                }}
                                            />
                                            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/70 dark:bg-glass-dark/70 backdrop-blur-sm border border-white/60 dark:border-white/10 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                                                {device.brand}
                                            </span>
                                        </div>

                                        {/* Content */}
                                        <div className="p-4 sm:p-5 flex flex-col flex-1">
                                            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug group-hover:text-pink-600 transition-all duration-300 line-clamp-2">
                                                {device.name}
                                            </h3>

                                            <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-1 mb-4">
                                                <FaMicrochip className="text-pink-500 dark:text-pink-400" />
                                                <span className="font-medium">{device.codename}</span>
                                            </div>

                                            {/* Detail mini-cards */}
                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="rounded-xl bg-slate-50/80 dark:bg-glass-dark/50 border border-slate-200/70 dark:border-white/10 px-3 py-2">
                                                    <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">Version</p>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate mt-1">
                                                        {device.supported_versions?.[0]?.version_code || "Latest"}
                                                    </p>
                                                </div>
                                                {device.maintainer && (
                                                    <div className="rounded-xl bg-slate-50/80 dark:bg-glass-dark/50 border border-slate-200/70 dark:border-white/10 px-3 py-2">
                                                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">Maintainer</p>
                                                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate mt-1">
                                                            {device.maintainer}
                                                        </p>
                                                    </div>
                                                )}
                                                {device.supported_versions?.[0]?.stable !== undefined && (
                                                    <div className="rounded-xl bg-slate-50/80 dark:bg-glass-dark/50 border border-slate-200/70 dark:border-white/10 px-3 py-2">
                                                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">Build</p>
                                                        <span className={`inline-flex items-center gap-1 mt-1 text-xs font-semibold ${device.supported_versions[0].stable ? "text-green-700 dark:text-green-400" : "text-amber-700 dark:text-amber-400"}`}>
                                                            <span className={`w-1.5 h-1.5 rounded-full ${device.supported_versions[0].stable ? "bg-green-500" : "bg-amber-500"}`} />
                                                            {device.supported_versions[0].stable ? "Stable" : "Beta"}
                                                        </span>
                                                    </div>
                                                )}
                                                {device.supported_versions?.[0]?.deprecated !== undefined && (
                                                    <div className="rounded-xl bg-slate-50/80 dark:bg-glass-dark/50 border border-slate-200/70 dark:border-white/10 px-3 py-2">
                                                        <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">Support</p>
                                                        <span className={`inline-flex items-center gap-1 mt-1 text-xs font-semibold ${!device.supported_versions[0].deprecated ? "text-blue-700 dark:text-blue-400" : "text-red-700 dark:text-red-400"}`}>
                                                            <span className={`w-1.5 h-1.5 rounded-full ${!device.supported_versions[0].deprecated ? "bg-blue-500" : "bg-red-500"}`} />
                                                            {!device.supported_versions[0].deprecated ? "Active" : "Inactive"}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="mt-auto pt-4">
                                                <DownloadButtonWithVariant
                                                    codename={device.codename}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.45, ease: easeOut }}
                        className="text-center py-20"
                    >
                        <div className="relative inline-block">
                            <div className="absolute inset-0 bg-pink-500 rounded-3xl blur-xl opacity-20"></div>
                            <div className="relative p-12 rounded-3xl bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-2xl">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-pink-100 dark:bg-pink-500/10 flex items-center justify-center border border-pink-200 dark:border-pink-500/30">
                                    <FaSearch className="text-3xl text-pink-500 dark:text-pink-400" />
                                </div>
                                <p className="text-slate-700 dark:text-slate-300 text-xl font-semibold mb-2">
                                    No devices found
                                </p>
                                <p className="text-slate-500 dark:text-slate-500 text-sm mb-6">
                                    Try adjusting your search or filters
                                </p>
                                <button
                                    onClick={() => {
                                        setSearch("");
                                        setSelectedBrand("All");
                                    }}
                                    className={`${btnPrimary} px-8 py-3 rounded-xl shadow-lg shadow-pink-500/30 hover:shadow-xl hover:shadow-pink-500/40 hover:scale-105`}
                                >
                                    Clear Filters
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Download;
