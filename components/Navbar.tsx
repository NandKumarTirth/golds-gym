"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Dumbbell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Pricing", href: "#pricing" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-black/95 backdrop-blur-xl shadow-2xl border-b border-yellow-500/20"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-20">
                        {/* Logo */}

            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <motion.div
                whileHover={{
                  rotate: 360,
                  scale: 1.15,
                }}
                transition={{
                  duration: 0.7,
                }}
                className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-yellow-500/30"
              >
                <Dumbbell
                  className="text-black"
                  size={22}
                />
              </motion.div>

              <div>
                <h1 className="text-white font-black text-2xl tracking-wider">
                  GOLD'S
                </h1>

                <p className="text-yellow-400 text-xs tracking-[5px] uppercase">
                  FITNESS CLUB
                </p>
              </div>
            </Link>

            {/* Desktop Menu */}

            <nav className="hidden lg:flex items-center gap-10">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="relative text-white font-medium tracking-wide group"
                >
                  <span className="transition duration-300 group-hover:text-yellow-400">
                    {item.name}
                  </span>

                  <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
                </Link>
              ))}
            </nav>
                        {/* Right Side */}

            <div className="hidden lg:flex items-center gap-5">
              <motion.a
                href="#pricing"
                whileHover={{
                  scale: 1.06,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="px-7 py-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black font-bold tracking-wide shadow-xl shadow-yellow-500/30 hover:shadow-yellow-500/50 transition"
              >
                Join Now
              </motion.a>
            </div>

            {/* Mobile Button */}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-white"
            >
              {isOpen ? (
                <X size={30} />
              ) : (
                <Menu size={30} />
              )}
            </button>

          </div>
        </div>
                <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-black/95 backdrop-blur-2xl border-t border-yellow-500/20"
            >
              <div className="px-6 py-8 flex flex-col gap-6">
                {navLinks.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: -25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.08,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block text-lg font-semibold text-white hover:text-yellow-400 transition-colors duration-300"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.a
                  href="#pricing"
                  onClick={() => setIsOpen(false)}
                  whileTap={{ scale: 0.95 }}
                  whileHover={{ scale: 1.03 }}
                  className="mt-3 flex items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 py-3 text-black font-bold shadow-xl shadow-yellow-500/30"
                >
                  Join Now
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
