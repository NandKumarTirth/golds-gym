"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import { useEffect, useState } from "react";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
          }}
          transition={{
            duration: 0.7,
            ease: "easeInOut",
          }}
          className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden bg-black"
        >
          {/* Background Glow */}

          <div className="loader-glow" />

          {/* Rotating Ring */}

          <div className="loader-ring" />

          {/* Logo */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.75,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.6,
            }}
            className="relative z-20 flex flex-col items-center"
          >
            <div className="logo-circle">

              <div className="logo-shine" />

              <motion.div
                animate={{
                  rotate: [0, -8, 8, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Dumbbell
                  size={60}
                  strokeWidth={2.6}
                  className="text-black"
                />
              </motion.div>

            </div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.25,
              }}
              className="mt-10 text-5xl font-black tracking-[8px] text-white md:text-6xl"
            >
              GOLD'S
              <span className="text-yellow-400"> GYM</span>
            </motion.h1>

            <motion.p
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.2,
              }}
              className="mt-5 text-xs uppercase tracking-[8px] text-gray-400"
            >
              Build • Strength • Transform
            </motion.p>

            {/* Progress */}

            <div className="loader-progress">

              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: "100%",
                }}
                transition={{
                  duration: 1.6,
                  ease: "easeInOut",
                }}
                className="loader-progress-bar"
              />

            </div>
                        {/* Loading Text */}

            <motion.span
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="mt-5 text-sm font-medium tracking-[4px] text-yellow-400"
            >
              LOADING EXPERIENCE...
            </motion.span>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}