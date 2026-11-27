import { Suspense, lazy } from "react";
import { Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTransition from "./components/PageTransition";
import ScrollToTop from "./components/ScrollToTop";
import BackToTop from "./components/BackToTop";

const Home = lazy(() => import("./pages/Home"));
const Blog = lazy(() => import("./pages/Blog"));
const Team = lazy(() => import("./pages/Team"));
const Download = lazy(() => import("./pages/Download"));
const DownloadDetail = lazy(() => import("./pages/DownloadDetail"));
const Stats = lazy(() => import("./pages/Stats"));

const PageLoader = () => (
    <div className="flex items-center justify-center py-24">
        <div className="h-8 w-8 rounded-full border-2 border-pink-500/30 border-t-pink-500 animate-spin" />
    </div>
);

const App = () => {
    const location = useLocation();

    return (
        <>
            <ScrollToTop />
            <Navbar />
            <main className="pt-20 px-4">
                <AnimatePresence mode="wait">
                    <PageTransition key={location.pathname}>
                        <Suspense fallback={<PageLoader />}>
                            <Routes location={location}>
                                <Route path="/" element={<Home />} />
                                <Route path="/changelog" element={<Blog />} />
                                <Route path="/team" element={<Team />} />
                                <Route path="/download" element={<Download />} />
                                <Route
                                    path="/download/devices/:codename/:variant"
                                    element={<DownloadDetail />}
                                />
                                <Route
                                    path="/download/devices/:codename"
                                    element={<DownloadDetail />}
                                />
                                <Route path="/stats" element={<Stats />} />
                                <Route path="*" element={<Navigate to="/" replace />} />
                            </Routes>
                        </Suspense>
                    </PageTransition>
                </AnimatePresence>
            </main>
            <Footer />
            <BackToTop />
        </>
    );
};

export default App;
