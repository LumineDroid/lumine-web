import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    FaDownload,
    FaArrowLeft,
    FaMicrochip,
    FaCopy,
    FaExclamationTriangle,
    FaCheckCircle,
    FaInfoCircle,
    FaHistory,
    FaWrench,
    FaTelegram,
    FaTimes
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { CircularProgress } from "@mui/material";

const DownloadDetail = () => {
    const { codename, variant: routeVariant } = useParams();
    const navigate = useNavigate();

    const allowedVariants = ["bellflower", "bynx"];

    const variant = allowedVariants.includes(routeVariant)
        ? routeVariant
        : "bellflower";

    const [device, setDevice] = useState(null);
    const [error, setError] = useState(null);
    const [changelog, setChangelog] = useState("");
    const [openModal, setOpenModal] = useState(null);
    const [loading, setLoading] = useState(true);
    const [copied, setCopied] = useState("");

    useEffect(() => {
        if (routeVariant && !allowedVariants.includes(routeVariant)) {
            navigate(`/download/devices/${codename}/bellflower`, {
                replace: true
            });
        }
    }, [routeVariant, codename, navigate]);

    useEffect(() => {
        fetchDeviceDetails();
    }, [codename, variant]);

    const fetchDeviceDetails = async () => {
        try {
            setLoading(true);
            setError(null);
            const devicesResponse = await fetch(
                "https://raw.githubusercontent.com/LumineDroid-Devices/official_devices/refs/heads/bellflower/devices.json"
            );
            const devicesData = await devicesResponse.json();
            let baseDevice = null;
            Object.keys(devicesData).forEach(brand => {
                const devices = Array.isArray(devicesData[brand])
                    ? devicesData[brand]
                    : [];
                const d = devices.find(d => d.codename === codename);
                if (d && !baseDevice) {
                    baseDevice = {
                        ...d,
                        brand,
                        image: `https://github.com/LumineDroid-Devices/official_devices/raw/refs/heads/bellflower/assets/devices/${d.codename}.webp`
                    };
                }
            });
            if (!baseDevice) {
                setError("Device not found.");
                setLoading(false);
                return;
            }
            let buildData = null;
            try {
                const apiUrl = `https://raw.githubusercontent.com/LumineDroid-Devices/official_devices/refs/heads/${variant}/API/${codename}.json`;
                const res = await fetch(apiUrl);
                if (res.ok) {
                    const data = await res.json();
                    if (data.response && data.response.length > 0) {
                        buildData = { ...data.response[0], branch: variant };
                    }
                }
            } catch {
                // API metadata is optional; fall back to base device info.
            }
            const detailedDevice = buildData
                ? { ...baseDevice, ...buildData }
                : baseDevice;
            setDevice(detailedDevice);
            try {
                const changelogRes = await fetch(
                    `https://raw.githubusercontent.com/LumineDroid-Devices/official_devices/refs/heads/${variant}/changelogs/${codename}.txt`
                );
                if (changelogRes.ok) {
                    setChangelog(await changelogRes.text());
                } else {
                    setChangelog("Changelog not available for this device.");
                }
            } catch {
                setChangelog("Changelog not available for this device.");
            }
        } catch {
            setError("Failed to fetch device details.");
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = (text, type) => {
        navigator.clipboard.writeText(text);
        setCopied(type);
        setTimeout(() => setCopied(""), 2000);
    };

    const formatDate = timestamp => {
        if (!timestamp) return "Unknown";
        const date = new Date(parseInt(timestamp) * 1000);
        return date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
        });
    };

    const formatFileSize = bytes => {
        if (!bytes) return "Unknown";
        const gb = bytes / (1024 * 1024 * 1024);
        return `${gb.toFixed(2)} GB`;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="flex flex-col items-center gap-4 px-10 py-8 rounded-3xl bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-xl shadow-pink-500/10">
                    <CircularProgress size={48} thickness={4} color="primary" />
                    <p className="text-slate-600 dark:text-slate-400 font-medium">
                        Loading device...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <div className="inline-block p-8 rounded-3xl bg-white/80 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-xl shadow-pink-500/10">
                        <FaExclamationTriangle className="text-4xl text-red-500 dark:text-red-400 mx-auto mb-4" />
                        <p className="text-slate-900 dark:text-white font-semibold mb-2">
                            {error}
                        </p>
                        <button
                            onClick={() => navigate("/download")}
                            className="mt-4 px-6 py-2.5 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-medium transition text-sm"
                        >
                            Back to Downloads
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (!device) return null;

    const detailRows = [
        device.maintainer && {
            id: "maintainer",
            label: "Maintainer",
            value: device.maintainer
        },
        device.size && {
            id: "size",
            label: "File size",
            value: formatFileSize(device.size)
        },
        device.filename && {
            id: "filename",
            label: "Filename",
            value: device.filename,
            mono: true,
            copy: "filename"
        },
        device.sha256 && {
            id: "sha256",
            label: "SHA256",
            value: device.sha256,
            mono: true,
            copy: "sha256"
        },
        device.md5 && {
            id: "md5",
            label: "MD5",
            value: device.md5,
            mono: true,
            copy: "md5"
        }
    ].filter(Boolean);

    const actions = [
        { id: "details", label: "More Details", icon: FaInfoCircle },
        { id: "changelog", label: "Changelog", icon: FaHistory },
        { id: "install", label: "Installation", icon: FaWrench }
    ];

    return (
        <div className="min-h-screen pt-4 sm:pt-6 px-4 sm:px-6 md:px-10 lg:px-20 pb-16">
            <div className="max-w-7xl mx-auto w-full">
                <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    onClick={() => navigate("/download")}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/75 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:border-pink-300 dark:hover:border-pink-500/30 font-medium mb-6 transition text-sm focus-visible:outline-2 focus-visible:outline-pink-500"
                >
                    <FaArrowLeft />
                    <span>Back</span>
                </motion.button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-5"
                >
                    {/* Unified device card: image + content */}
                    <div className="rounded-3xl bg-white/75 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 overflow-hidden">
                        <div className="grid grid-cols-1 sm:grid-cols-[240px_1fr]">
                            <div className="bg-white/40 dark:bg-glass-dark/40 p-6 flex items-center justify-center aspect-square sm:aspect-auto">
                                <img
                                    src={device.image}
                                    alt={device.name}
                                    loading="lazy"
                                    decoding="async"
                                    className="w-full h-full object-contain"
                                    onError={e => {
                                        e.target.src =
                                            "https://via.placeholder.com/400x400?text=" +
                                            encodeURIComponent(device.codename);
                                    }}
                                />
                            </div>

                            <div className="p-6 sm:p-8 flex flex-col gap-5">
                                <div className="flex items-start justify-between gap-3 flex-wrap">
                                    <div>
                                        <span className="inline-block px-2.5 py-1 rounded-full bg-pink-500 text-white text-xs font-semibold">
                                            {device.brand}
                                        </span>
                                        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight">
                                            {device.name}
                                        </h1>
                                        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                                            <FaMicrochip className="text-xs" />
                                            {device.codename}
                                        </p>
                                    </div>

                                    {device.branch && (
                                        <div className="inline-flex items-center rounded-full border border-white/50 dark:border-white/10 bg-white/40 dark:bg-glass-dark/40 p-0.5">
                                            {allowedVariants.map(v => (
                                                <button
                                                    key={v}
                                                    onClick={() =>
                                                        v !== variant &&
                                                        navigate(
                                                            `/download/devices/${codename}/${v}`
                                                        )
                                                    }
                                                    className={`px-3 py-1 text-xs font-semibold capitalize rounded-full transition focus-visible:outline-2 focus-visible:outline-pink-500 ${
                                                        variant === v
                                                            ? "bg-pink-500 text-white shadow-sm"
                                                            : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                                                    }`}
                                                >
                                                    {v}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {(device.maintainer || device.datetime || device.version || device.size) && (
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                                        {device.maintainer && (
                                            <div className="flex items-center gap-2.5">
                                                <img
                                                    src={device.github ? `${device.github}.png` : ""}
                                                    alt=""
                                                    loading="lazy"
                                                    decoding="async"
                                                    onError={e => {
                                                        e.target.style.display = "none";
                                                    }}
                                                    className="w-7 h-7 rounded-full object-cover border border-white/50 dark:border-white/10 flex-shrink-0"
                                                />
                                                <div className="leading-tight">
                                                    <p className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                                        Maintainer
                                                    </p>
                                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                                        {device.maintainer}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                        {device.datetime && (
                                            <div className="leading-tight">
                                                <p className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                                    Build
                                                </p>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                                    {formatDate(device.datetime)}
                                                </p>
                                            </div>
                                        )}
                                        {device.version && (
                                            <div className="leading-tight">
                                                <p className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                                    Version
                                                </p>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                                    {device.version}
                                                </p>
                                            </div>
                                        )}
                                        {device.size && (
                                            <div className="leading-tight">
                                                <p className="text-[10px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                                    Size
                                                </p>
                                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100">
                                                    {formatFileSize(device.size)}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                <a
                                    href={device.download || "#"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`flex items-center justify-center gap-2.5 w-full px-6 py-3.5 rounded-xl font-bold text-sm transition active:scale-[0.98] mt-auto ${
                                        device.download
                                            ? "bg-pink-600 hover:bg-pink-700 text-white shadow-lg shadow-pink-500/25 focus-visible:outline-2 focus-visible:outline-pink-500"
                                            : "bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed"
                                    }`}
                                    disabled={!device.download}
                                >
                                    <FaDownload className="text-base" />
                                    <span>
                                        {device.download
                                            ? "Download ROM"
                                            : "Link Unavailable"}
                                    </span>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {actions.map(a => {
                            const Icon = a.icon;
                            return (
                                <button
                                    key={a.id}
                                    onClick={() => setOpenModal(a.id)}
                                    className="flex flex-col items-center justify-center gap-2.5 px-4 py-5 rounded-2xl bg-white/75 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 hover:border-pink-300 dark:hover:border-pink-500/30 transition text-slate-700 dark:text-slate-200 font-medium text-sm active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-pink-500"
                                >
                                    <Icon className="text-pink-600 dark:text-pink-400 text-xl" />
                                    <span>{a.label}</span>
                                </button>
                            );
                        })}
                        <a
                            href={device.forum || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-disabled={!device.forum}
                            className="flex flex-col items-center justify-center gap-2.5 px-4 py-5 rounded-2xl bg-white/75 dark:bg-glass-dark/55 backdrop-blur-xl border border-white/50 dark:border-white/10 hover:border-pink-300 dark:hover:border-pink-500/30 transition text-slate-700 dark:text-slate-200 font-medium text-sm active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-pink-500"
                        >
                            <FaTelegram className="text-pink-600 dark:text-pink-400 text-xl" />
                            <span>Support Group</span>
                        </a>
                    </div>
                </motion.div>

                {/* Modal */}
                <AnimatePresence>
                    {openModal && (
                        <motion.div
                            className="fixed inset-0 z-50 flex items-center justify-center p-4"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <div
                                className="absolute inset-0 bg-black/45 backdrop-blur-sm"
                                onClick={() => setOpenModal(null)}
                            />
                            <motion.div
                                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 24, scale: 0.97 }}
                                transition={{ duration: 0.2 }}
                                className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-3xl bg-white/95 dark:bg-glass-dark/95 backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-2xl flex flex-col"
                                role="dialog"
                                aria-modal="true"
                            >
                                <div className="flex items-center justify-between px-5 py-4 border-b border-white/50 dark:border-white/10">
                                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                                        {openModal === "details" && "More Details"}
                                        {openModal === "changelog" && "Changelog"}
                                        {openModal === "install" && "Installation"}
                                    </h2>
                                    <button
                                        onClick={() => setOpenModal(null)}
                                        className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition flex-shrink-0 text-slate-500 dark:text-slate-400 hover:text-pink-500 dark:hover:text-pink-400 focus-visible:outline-2 focus-visible:outline-pink-500"
                                        aria-label="Close"
                                    >
                                        <FaTimes />
                                    </button>
                                </div>

                                <div className="overflow-y-auto p-5 sm:p-6">
                                    {openModal === "details" && (
                                        <div className="divide-y divide-white/50 dark:divide-white/10 -mx-5 sm:-mx-6">
                                            {detailRows.map(row => (
                                                <div
                                                    key={row.id}
                                                    className="flex items-center gap-4 px-5 sm:px-6 py-3.5"
                                                >
                                                    <div className="min-w-0 flex-1">
                                                        <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                                            {row.label}
                                                        </p>
                                                        <p
                                                            className={`mt-0.5 text-sm text-slate-800 dark:text-slate-100 ${
                                                                row.mono
                                                                    ? "font-mono break-all leading-relaxed"
                                                                    : "font-medium truncate"
                                                            }`}
                                                        >
                                                            {row.value}
                                                        </p>
                                                    </div>
                                                    {row.copy && (
                                                        <button
                                                            onClick={() =>
                                                                copyToClipboard(
                                                                    row.value,
                                                                    row.copy
                                                                )
                                                            }
                                                            className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex-shrink-0 text-slate-400 dark:text-slate-500 hover:text-pink-500 dark:hover:text-pink-400 focus-visible:outline-2 focus-visible:outline-pink-500"
                                                            title={`Copy ${row.label}`}
                                                            aria-label={`Copy ${row.label}`}
                                                        >
                                                            {copied ===
                                                            row.copy ? (
                                                                <FaCheckCircle className="text-sm text-pink-500" />
                                                            ) : (
                                                                <FaCopy className="text-sm" />
                                                            )}
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {openModal === "changelog" && (
                                        <pre className="whitespace-pre-wrap text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-mono leading-relaxed">
                                            {changelog}
                                        </pre>
                                    )}

                                    {openModal === "install" && (
                                        <>
                                            <ol className="space-y-3">
                                                {[
                                                    "Unlock the bootloader of your device",
                                                    "Install a custom recovery (TWRP/OrangeFox)",
                                                    "Boot into recovery and wipe data, cache, dalvik",
                                                    "Flash the LumineDroid ZIP file",
                                                    "Reboot and enjoy LumineDroid"
                                                ].map((step, index) => (
                                                    <li
                                                        key={index}
                                                        className="flex gap-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                                                    >
                                                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-500 text-white font-bold flex items-center justify-center text-xs">
                                                            {index + 1}
                                                        </span>
                                                        <span className="flex-1 pt-0.5">
                                                            {step}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ol>
                                            <div className="mt-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800">
                                                <div className="flex gap-3">
                                                    <FaExclamationTriangle className="text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5 text-sm" />
                                                    <div>
                                                        <p className="font-bold text-amber-900 dark:text-amber-300 text-sm mb-1">
                                                            Warning
                                                        </p>
                                                        <p className="text-xs text-amber-800 dark:text-amber-400">
                                                            Flashing custom ROMs
                                                            may void warranty.
                                                            Always backup your
                                                            data first.
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default DownloadDetail;
