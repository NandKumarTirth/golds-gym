"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Dumbbell,
  HeartPulse,
  Flame,
  PersonStanding,
  Activity,
  ShieldCheck,
} from "lucide-react";

const programs = [
  {
    title: "Strength Training",
    gif: "/gifs/strength.gif",
    icon: Dumbbell,
    desc: "Build muscle, improve strength and increase overall performance with advanced strength workouts.",
  },
  {
    title: "Fat Loss",
    gif: "/gifs/fatloss.gif",
    icon: Flame,
    desc: "Scientifically designed fat burning programs with cardio and nutrition support.",
  },
  {
    title: "CrossFit",
    gif: "/gifs/crossfit.gif",
    icon: Activity,
    desc: "High-intensity functional workouts that improve endurance and athletic performance.",
  },
  {
    title: "Personal Training",
    gif: "/gifs/personal.gif",
    icon: PersonStanding,
    desc: "One-on-one coaching tailored specifically to your goals and body type.",
  },
  {
    title: "Nutrition Coaching",
    gif: "/gifs/nutrition.gif",
    icon: HeartPulse,
    desc: "Custom meal plans and nutrition guidance to maximize your transformation.",
  },
  {
    title: "Body Transformation",
    gif: "/gifs/transformation.gif",
    icon: ShieldCheck,
    desc: "Complete transformation package including workouts, diet and expert monitoring.",
  },
];

export default function Programs() {
  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-black py-28"
    >
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[150px]" />

      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[170px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-yellow-400">
            Our Programs
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Train With
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Experts
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Choose from our professionally designed fitness programs and
            transform your body with expert guidance and world-class training.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -12,
                  scale: 1.02,
                }}
                className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500"
              >
                {/* GIF */}

                <div className="relative h-80 overflow-hidden">

                  <img
                    src={program.gif}
                    alt={program.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                  {/* Icon */}

                  <motion.div
                    whileHover={{
                      rotate: 10,
                      scale: 1.1,
                    }}
                    className="absolute left-6 top-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500 text-black shadow-xl shadow-yellow-500/40"
                  >
                    <Icon size={28} />
                  </motion.div>

                  {/* Premium Badge */}

                  <div className="absolute right-6 top-6 rounded-full border border-yellow-500/30 bg-black/70 px-4 py-2 backdrop-blur-xl">
                    <span className="text-xs font-semibold uppercase tracking-[3px] text-yellow-400">
                      Premium
                    </span>
                  </div>

                  {/* Title */}

                  <div className="absolute bottom-6 left-6 right-6">

                    <h3 className="text-3xl font-black text-white">
                      {program.title}
                    </h3>

                    <div className="mt-3 h-1 w-16 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-28" />

                  </div>

                </div>

                {/* Content */}

                <div className="p-7">

                  <p className="leading-8 text-gray-400">
                    {program.desc}
                  </p>

                  <div className="mt-8 flex items-center justify-between">

                    <span className="rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm font-semibold text-yellow-400">
                      Premium Training
                    </span>

                    <motion.a
                      href="#contact"
                      whileHover={{
                        x: 5,
                      }}
                      className="flex items-center gap-2 font-semibold text-white transition hover:text-yellow-400"
                    >
                      Explore

                      <ArrowRight
                        size={18}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </motion.a>

                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>
                {/* Premium CTA */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden rounded-[36px] border border-yellow-500/20 bg-gradient-to-r from-yellow-500/10 via-black to-yellow-500/10 p-10 lg:p-14"
        >
          <div className="flex flex-col items-center justify-between gap-10 lg:flex-row">

            <div>

              <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[4px] text-yellow-400">
                Premium Membership
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Start Your
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}Fitness Journey
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Whether your goal is weight loss, muscle gain or overall fitness,
                our expert trainers and premium facilities are ready to help you
                achieve real results.
              </p>

            </div>

            <motion.a
              href="#contact"
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Join Now
            </motion.a>

          </div>
        </motion.div>

        </div>

    </section>
  );
}