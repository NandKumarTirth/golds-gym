"use client";

import { motion } from "framer-motion";
import { Clock } from "lucide-react";

const schedule = [
  {
    day: "Monday",
    morning: "6:00 AM - 9:00 AM",
    evening: "5:00 PM - 10:00 PM",
    workout: "Chest & Triceps",
  },
  {
    day: "Tuesday",
    morning: "6:00 AM - 9:00 AM",
    evening: "5:00 PM - 10:00 PM",
    workout: "Back & Biceps",
  },
  {
    day: "Wednesday",
    morning: "6:00 AM - 9:00 AM",
    evening: "5:00 PM - 10:00 PM",
    workout: "Leg Day",
  },
  {
    day: "Thursday",
    morning: "6:00 AM - 9:00 AM",
    evening: "5:00 PM - 10:00 PM",
    workout: "Shoulders",
  },
  {
    day: "Friday",
    morning: "6:00 AM - 9:00 AM",
    evening: "5:00 PM - 10:00 PM",
    workout: "Arms",
  },
  {
    day: "Saturday",
    morning: "7:00 AM - 10:00 AM",
    evening: "5:00 PM - 9:00 PM",
    workout: "Full Body Workout",
  },
  {
    day: "Sunday",
    morning: "8:00 AM - 10:00 AM",
    evening: "Closed",
    workout: "Recovery & Stretching",
  },
];

export default function Schedule() {
  return (
    <section
      id="schedule"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[160px]" />

      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-yellow-400">
            Workout Schedule
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Weekly
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Training Plan
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Stay consistent with our professionally designed weekly workout
            schedule and achieve your fitness goals faster.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                      {schedule.map((item, index) => (
            <motion.div
              key={item.day}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
                scale: 1.02,
              }}
              className="group rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:border-yellow-500/40"
            >
              {/* Day */}

              <div className="flex items-center justify-between">

                <h3 className="text-3xl font-black text-white">
                  {item.day}
                </h3>

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-500 text-black shadow-lg shadow-yellow-500/30">
                  <Clock size={28} />
                </div>

              </div>

              {/* Workout */}

              <div className="mt-8">

                <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-yellow-400">
                  Workout
                </span>

                <h4 className="mt-5 text-2xl font-bold text-white">
                  {item.workout}
                </h4>

              </div>

              {/* Timings */}

              <div className="mt-8 space-y-5">

                <div className="flex items-center justify-between rounded-2xl bg-black/40 p-4">

                  <span className="font-semibold text-gray-400">
                    Morning
                  </span>

                  <span className="font-bold text-yellow-400">
                    {item.morning}
                  </span>

                </div>

                <div className="flex items-center justify-between rounded-2xl bg-black/40 p-4">

                  <span className="font-semibold text-gray-400">
                    Evening
                  </span>

                  <span
                    className={`font-bold ${
                      item.evening === "Closed"
                        ? "text-red-400"
                        : "text-yellow-400"
                    }`}
                  >
                    {item.evening}
                  </span>

                </div>

              </div>

            </motion.div>
          ))}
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
                Train Smarter
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Stay Consistent &
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}Achieve More
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Follow our weekly workout schedule, stay disciplined,
                and let our expert trainers guide you toward your
                transformation journey.
              </p>

            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Book Your Session
            </motion.a>

          </div>
        </motion.div>

        {/* Statistics */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              number: "7",
              label: "Training Days",
            },
            {
              number: "14+",
              label: "Workout Sessions",
            },
            {
              number: "45+",
              label: "Certified Trainers",
            },
            {
              number: "5000+",
              label: "Happy Members",
            },
          ].map((item) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -8,
                scale: 1.04,
              }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-xl"
            >
              <h3 className="text-5xl font-black text-yellow-400">
                {item.number}
              </h3>

              <p className="mt-4 text-gray-400">
                {item.label}
              </p>
            </motion.div>
          ))}

        </div>

      </div>

      {/* Bottom Glow */}

      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

    </section>
  );
}
       