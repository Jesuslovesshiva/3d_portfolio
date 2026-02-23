import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { weddingInfo } from "../../data/weddingData";

const navLinks = [
  { path: "/wedding", label: "Home", icon: "♥" },
  { path: "/wedding/rsvp", label: "RSVP", icon: "✉" },
  { path: "/wedding/gifts", label: "Gift List", icon: "🎁" },
  { path: "/wedding/admin", label: "Dashboard", icon: "📊" },
];

const WeddingNav = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="wedding-nav fixed top-0 left-0 right-0 z-50">
      <div className="backdrop-blur-xl bg-[#1a1a2e]/80 border-b border-[#b8860b]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo / Couple name */}
            <Link to="/wedding" className="flex items-center gap-2 group">
              <span className="text-2xl group-hover:scale-110 transition-transform">💍</span>
              <span className="font-serif text-lg tracking-wide text-[#d4a574] group-hover:text-[#b8860b] transition-colors">
                {weddingInfo.coupleName}
              </span>
            </Link>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? "text-[#1a1a2e]"
                        : "text-[#d4a574]/80 hover:text-[#d4a574]"
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="wedding-nav-pill"
                        className="absolute inset-0 bg-gradient-to-r from-[#b8860b] to-[#d4a574] rounded-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span className="text-xs">{link.icon}</span>
                      {link.label}
                    </span>
                  </Link>
                );
              })}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex flex-col gap-1.5 p-2"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="block w-6 h-0.5 bg-[#d4a574]"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="block w-6 h-0.5 bg-[#d4a574]"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="block w-6 h-0.5 bg-[#d4a574]"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden backdrop-blur-xl bg-[#1a1a2e]/95 border-b border-[#b8860b]/20 overflow-hidden"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-[#b8860b]/20 text-[#d4a574]"
                        : "text-[#d4a574]/60 hover:text-[#d4a574] hover:bg-white/5"
                    }`}
                  >
                    <span className="mr-2">{link.icon}</span>
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default WeddingNav;
