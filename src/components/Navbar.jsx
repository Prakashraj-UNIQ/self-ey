import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "about-us", label: "About Us" },
    { to: "/services", label: "Services" },
    { to: "/products", label: "Products" },
    { to: "contact-us", label: "Contact Us" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-brandBg border-b-2 bg-white">
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-25">
        {/* Brand */}
        <NavLink to="#home" className="flex items-center gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-brandOrange">
            Self<span className="text-brandRed">-Ey</span>
          </span>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-10 md:flex">
          <ul className="flex items-center gap-8 text-base text-gray-800">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `transition-colors hover:text-brandOrange ${
                      isActive ? "text-brandRed font-medium" : "text-gray-600"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile controls */}
        <div className="md:hidden">
          {/* Animated Hamburger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((p) => !p)}
            className="relative grid h-10 w-10 place-items-center rounded-full border border-gray-300/80 bg-white transition hover:border-brandOrange/60"
          >
            <div className="relative h-5 w-5">
              {/* 3 lines morphing into an X */}
              <motion.span
                className="absolute left-0 top-0 h-[2px] w-full rounded-full bg-gray-900"
                animate={{ y: menuOpen ? 8 : 0, rotate: menuOpen ? 45 : 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 rounded-full bg-gray-900"
                animate={{ opacity: menuOpen ? 0 : 1 }}
                transition={{ duration: 0.18 }}
              />
              <motion.span
                className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-gray-900"
                animate={{ y: menuOpen ? -8 : 0, rotate: menuOpen ? -45 : 0 }}
                transition={{ duration: 0.22, ease: "easeInOut" }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Slide-over panel */}
            <motion.nav
              key="panel"
              className="fixed right-0 top-0 z-50 h-full w-[80%] max-w-xs bg-white shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "tween",
                duration: 0.28,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <div className="flex items-center justify-between border-b border-gray-200 px-4 py-4">
                <span className="text-lg font-semibold text-brandOrange">
                  Self<span className="text-brandRed">-Ey</span>
                </span>
                <button
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="rounded-full p-2 hover:bg-gray-100"
                >
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>
              <ul className="space-y-2 px-4 py-4 bg-white text-gray-900">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-2 text-base transition hover:bg-gray-50 ${
                          isActive ? "text-brandRed font-medium" : "text-gray-600"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
