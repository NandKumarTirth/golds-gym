"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Trophy,
  HeartPulse,
  Dumbbell,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Trophy,
    title: "Certified Trainers",
    desc: "Train with highly experienced and certified fitness coaches.",
  },
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    desc: "Imported strength and cardio machines for every workout.",
  },
  {
    icon: HeartPulse,
    title: "Health Focus",
    desc: "Complete fitness, nutrition and wellness guidance.",
  },
  {
    icon: Users,
    title: "Fitness Community",
    desc: "Join thousands of members pushing each other every day.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black py-24"
    >
      {/* Background Glow */}

      <div className="absolute -left-40 top-24 h-96 w-96 rounded-full bg-yellow-500/10 blur-[140px]" />

      <div className="absolute -right-40 bottom-20 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mb-16 text-center">

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-yellow-400"
          >
            About Gold's Gym
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
            className="mt-6 text-4xl font-black text-white md:text-6xl"
          >
            Built For
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}
              Champions
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .4 }}
            viewport={{ once: true }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400"
          >
            We believe fitness is not just about lifting weights. It is about
            discipline, confidence, consistency and building the strongest
            version of yourself every single day.
          </motion.p>

        </div>

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left Image */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
            className="relative"
          >

            <div className="overflow-hidden rounded-[35px] border border-white/10">

              <Image
                src="/images/about.jpg"
                alt="Gym Interior"
                width={700}
                height={900}
                className="h-[650px] w-full object-cover transition duration-700 hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

            </div>

            {/* Experience Card */}

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute -bottom-8 left-8 rounded-3xl border border-yellow-500/30 bg-black/80 p-7 backdrop-blur-xl"
            >

              <h2 className="text-5xl font-black text-yellow-400">
                18+
              </h2>

              <p className="mt-2 text-white">
                Years Of Excellence
              </p>

            </motion.div>

          </motion.div>
                    {/* Right Content */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-yellow-400 font-semibold uppercase tracking-[4px]">
              Why Choose Us
            </span>

            <h2 className="mt-5 text-4xl md:text-5xl font-black leading-tight text-white">
              Unlock Your
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                {" "}True Potential
              </span>
            </h2>

            <p className="mt-7 text-lg leading-8 text-gray-400">
              Gold's Gym offers a complete fitness experience with modern
              equipment, expert trainers, nutrition guidance and a motivating
              atmosphere designed to help you achieve your goals faster.
            </p>

            {/* Checklist */}

            <div className="mt-10 grid gap-5">
              {[
                "Personalized Workout Plans",
                "Certified Fitness Coaches",
                "Modern Imported Equipment",
                "Nutrition & Diet Support",
                "Cardio, Strength & Functional Training",
                "Friendly Fitness Community",
              ].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ x: 8 }}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-500/20">
                    <CheckCircle2
                      size={22}
                      className="text-yellow-400"
                    />
                  </div>

                  <p className="text-white font-medium">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Feature Cards */}

            <div className="mt-12 grid gap-5 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={index}
                    whileHover={{
                      y: -8,
                      scale: 1.03,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                  >
                    <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500/20">
                      <Icon
                        size={28}
                        className="text-yellow-400"
                      />
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {feature.title}
                    </h3>

                    <p className="mt-3 leading-7 text-gray-400">
                      {feature.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
                        {/* Statistics */}

            <div className="mt-14 grid grid-cols-2 gap-5 md:grid-cols-4">
              {[
                {
                  number: "5000+",
                  label: "Active Members",
                },
                {
                  number: "45+",
                  label: "Expert Trainers",
                },
                {
                  number: "18+",
                  label: "Years Experience",
                },
                {
                  number: "98%",
                  label: "Success Rate",
                },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{
                    y: -8,
                    scale: 1.03,
                  }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl"
                >
                  <h3 className="text-4xl font-black text-yellow-400">
                    {item.number}
                  </h3>

                  <p className="mt-3 text-gray-400">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CTA */}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-14 flex flex-wrap gap-5"
            >
              <motion.a
                href="#pricing"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-8 py-4 font-bold text-black shadow-2xl shadow-yellow-500/30"
              >
                Join Today
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={{
                  scale: 1.05,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className="rounded-full border border-yellow-500/40 px-8 py-4 font-semibold text-white transition hover:bg-yellow-500/10"
              >
                Book Free Trial
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Achievement Banner */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 overflow-hidden rounded-[35px] border border-yellow-500/20 bg-gradient-to-r from-yellow-500/10 via-black to-yellow-500/10 p-10"
        >
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">
            <div>
              <h2 className="text-3xl font-black text-white md:text-5xl">
                Your Transformation Starts
                <span className="text-yellow-400"> Today.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
                Whether your goal is fat loss, muscle gain, strength,
                endurance, or overall wellness, our expert coaches will help
                you achieve results faster with personalized guidance.
              </p>
            </div>

            <motion.a
              href="#pricing"
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Become A Member
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}