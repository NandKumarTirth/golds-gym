"use client";

import { motion } from "framer-motion";
import {
  Play,
  ArrowRight,
  Users,
  Trophy,
  Dumbbell,
  Star,
  ChevronDown,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function Hero() {
  const [count, setCount] = useState({
    members: 0,
    trainers: 0,
    years: 0,
    rating: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => ({
        members: prev.members < 5000 ? prev.members + 50 : 5000,
        trainers: prev.trainers < 45 ? prev.trainers + 1 : 45,
        years: prev.years < 18 ? prev.years + 1 : 18,
        rating: prev.rating < 49 ? prev.rating + 1 : 49,
      }));
    }, 25);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-black pt-24 lg:pt-28"
    >
              {/* Background Video */}

      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}

      <div className="absolute inset-0 bg-black/70" />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
            <div className="relative z-20 flex h-full items-center pt-24 lg:pt-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-10">
                      {/* Left Content */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="flex flex-col justify-center"
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-yellow-400 backdrop-blur-xl"
            >
              <Star size={16} fill="currentColor" />
              India's Premium Fitness Club
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-5xl font-black uppercase leading-tight text-white sm:text-6xl lg:text-8xl"
            >
              Build
              <br />

              <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                Your Dream
              </span>

              <br />

              Body
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-8 max-w-xl text-lg leading-8 text-gray-300"
            >
              Push your limits with world-class equipment, certified trainers,
              personalized workout plans, nutrition guidance, and an energetic
              community dedicated to transforming your fitness journey.
            </motion.p>
                        {/* CTA Buttons */}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-10 flex flex-wrap gap-5"
            >
              <motion.a
                href="#pricing"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-8 py-4 font-bold text-black shadow-2xl shadow-yellow-500/30"
              >
                Join Now

                <ArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </motion.a>

              <motion.a
                href="#about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl"
              >
                <Play size={18} />

                Explore Gym
              </motion.a>
            </motion.div>
                        <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((item) => (
                  <div
                    key={item}
                    className="h-12 w-12 rounded-full border-2 border-black bg-gradient-to-br from-yellow-400 to-yellow-600"
                  />
                ))}
              </div>

              <div>
                <h3 className="font-bold text-white">
                  5000+ Happy Members
                </h3>

                <p className="text-sm text-gray-400">
                  Join India's fastest growing fitness community.
                </p>
              </div>
            </motion.div>
          </motion.div>
                    {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Main Glass Card */}

            <div className="relative w-full max-w-lg rounded-[35px] border border-white/10 bg-white/5 p-8 backdrop-blur-2xl shadow-[0_0_80px_rgba(234,179,8,0.12)]">

              <div className="mb-8">
                <span className="text-sm uppercase tracking-[4px] text-yellow-400">
                  Live Statistics
                </span>

                <h2 className="mt-3 text-3xl font-black text-white">
                  Performance Dashboard
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-5">
                                {/* Members */}

                <motion.div
                  whileHover={{
                    scale: 1.05,
                    y: -6,
                  }}
                  className="rounded-3xl border border-white/10 bg-black/40 p-6"
                >
                  <Users
                    size={34}
                    className="mb-4 text-yellow-400"
                  />

                  <h3 className="text-3xl font-black text-white">
                    {count.members.toLocaleString()}+
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Active Members
                  </p>
                </motion.div>

                {/* Trainers */}

                <motion.div
                  whileHover={{
                    scale: 1.05,
                    y: -6,
                  }}
                  className="rounded-3xl border border-white/10 bg-black/40 p-6"
                >
                  <Dumbbell
                    size={34}
                    className="mb-4 text-yellow-400"
                  />

                  <h3 className="text-3xl font-black text-white">
                    {count.trainers}+
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Expert Trainers
                  </p>
                </motion.div>
                                {/* Experience */}

                <motion.div
                  whileHover={{
                    scale: 1.05,
                    y: -6,
                  }}
                  className="rounded-3xl border border-white/10 bg-black/40 p-6"
                >
                  <Trophy
                    size={34}
                    className="mb-4 text-yellow-400"
                  />

                  <h3 className="text-3xl font-black text-white">
                    {count.years}+
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Years Experience
                  </p>
                </motion.div>

                {/* Rating */}

                <motion.div
                  whileHover={{
                    scale: 1.05,
                    y: -6,
                  }}
                  className="rounded-3xl border border-white/10 bg-black/40 p-6"
                >
                  <Star
                    size={34}
                    fill="currentColor"
                    className="mb-4 text-yellow-400"
                  />

                  <h3 className="text-3xl font-black text-white">
                    {count.rating / 10}
                  </h3>

                  <p className="mt-2 text-gray-400">
                    Average Rating
                  </p>
                </motion.div>

              </div>
            </div>
                        {/* Floating Badge */}

            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute -top-8 -right-6 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 px-6 py-4 backdrop-blur-xl"
            >
              <p className="text-sm text-yellow-400">
                Open 24/7
              </p>

              <h4 className="text-xl font-bold text-white">
                Train Anytime
              </h4>
            </motion.div>

            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="absolute -bottom-8 -left-6 rounded-2xl border border-yellow-500/30 bg-black/60 px-6 py-4 backdrop-blur-xl"
            >
              <p className="text-sm text-gray-400">
                Personal Coaching
              </p>

              <h4 className="text-xl font-bold text-yellow-400">
                Available
              </h4>
            </motion.div>

          </motion.div>
                    {/* Scroll Indicator */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{
                y: [0, 12, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
              }}
              className="flex flex-col items-center gap-3"
            >
              <span className="text-xs uppercase tracking-[4px] text-gray-400">
                Scroll Down
              </span>

              <div className="flex h-12 w-7 items-start justify-center rounded-full border-2 border-yellow-500/50 p-1">
                <motion.div
                  animate={{
                    y: [0, 14, 0],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                  }}
                  className="h-2.5 w-2.5 rounded-full bg-yellow-400"
                />
              </div>

              <ChevronDown
                size={20}
                className="text-yellow-400"
              />
            </motion.div>
          </motion.div>

          {/* Decorative Glow */}

          <div className="absolute -left-40 top-32 h-80 w-80 rounded-full bg-yellow-500/10 blur-[120px]" />

          <div className="absolute -right-40 bottom-24 h-96 w-96 rounded-full bg-yellow-400/10 blur-[150px]" />

          {/* Bottom Fade */}

          <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-black to-transparent" />
        </div>
      </div>
    </section>
  );
}
          
