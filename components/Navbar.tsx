"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Hero", href: "#hero" },
  { label: "Our Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Love Letter", href: "#letter" },
  { label: "Fun Facts", href: "#fun-facts" }
];

export function Navbar() {
  const [active, setActive] = useState(navLinks[0].href);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-4 z-50"
    >
      <div className="mx-auto flex max-w-4xl items-center gap-2 rounded-full border border-white/80 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-lg shadow-pink-200/50 backdrop-blur-xl">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setActive(link.href)}
            className={`relative rounded-full px-3 py-1 transition hover:text-pink-500 ${
              active === link.href ? "text-pink-500" : ""
            }`}
          >
            {active === link.href && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 -z-10 rounded-full bg-pink-100"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            {link.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}

