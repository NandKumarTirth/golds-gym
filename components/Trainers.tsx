"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { FaInstagram, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { div } from "framer-motion/m";

const trainers = [
  {
    name: "Michael Carter",
    role: "Strength Coach",
    experience: "12+ Years",
    image: "/images/trainer1.jpg",
    specialty: "Muscle Building & Powerlifting",
  },
  {
    name: "Jackson Lee",
    role: "Fitness Coach",
    experience: "9+ Years",
    image: "/images/trainer2.jpg",
    specialty: "Weight Loss & Functional Training",
  },
  {
    name: "Daniel Brooks",
    role: "CrossFit Expert",
    experience: "10+ Years",
    image: "/images/trainer3.jpg",
    specialty: "CrossFit & Athletic Performance",
  },
  {
    name: "Watson Smith",
    role: "Nutrition Coach",
    experience: "8+ Years",
    image: "/images/trainer4.jpg",
    specialty: "Nutrition & Body Transformation",
  },
];

export default function Trainers() {
  return (
    <section
      id="trainers"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[160px]" />

      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-yellow-400">
            Our Trainers
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Meet Our
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Experts
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Learn from certified fitness professionals dedicated to helping
            you become stronger, healthier and more confident.
          </p>
        </motion.div>

        {/* Trainers Grid */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
                      {trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
              }}
              className="group overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl"
            >
              {/* Image */}

              <div className="relative h-[420px] overflow-hidden">

                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  sizes="(max-width:768px)100vw,(max-width:1200px)50vw,25vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Experience */}

                <div className="absolute left-5 top-5 rounded-full border border-yellow-500/30 bg-black/70 px-4 py-2 backdrop-blur-xl">
                  <span className="text-xs font-bold uppercase tracking-[2px] text-yellow-400">
                    {trainer.experience}
                  </span>
                </div>

                {/* Social Icons */}

                <div className="absolute right-5 top-5 flex flex-col gap-3 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100">

                  <a
                    href="#"
                    className="rounded-full bg-yellow-500 p-3 text-black transition hover:scale-110"
                  >
                    <FaInstagram size={18} />
                  </a>

                  <a
                    href="#"
                    className="rounded-full bg-yellow-500 p-3 text-black transition hover:scale-110"
                  >
                    <FaFacebookF size={18} />
                  </a>

                  <a
                    href="#"
                    className="rounded-full bg-yellow-500 p-3 text-black transition hover:scale-110"
                  >
                    <FaLinkedinIn size={18} />
                  </a>

                </div>

                {/* Bottom Text */}

                <div className="absolute bottom-6 left-6 right-6">

                  <h3 className="text-3xl font-black text-white">
                    {trainer.name}
                  </h3>

                  <p className="mt-2 text-yellow-400">
                    {trainer.role}
                  </p>

                </div>

              </div>

              {/* Content */}

              <div className="p-7">

                <p className="leading-8 text-gray-400">
                  {trainer.specialty}
                </p>

                <motion.a
                  href="#contact"
                  whileHover={{ x: 5 }}
                  className="mt-7 inline-flex items-center rounded-full border border-yellow-500/30 px-5 py-3 font-semibold text-white transition hover:bg-yellow-500 hover:text-black"
                >
                  Book a Session
                </motion.a>

              </div>

            </motion.div>
          ))}
        </div>
                {/* CTA Section */}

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
                Professional Coaching
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Train With The
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}Best Coaches
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Every trainer is certified and committed to helping you achieve
                your fitness goals through personalized coaching, motivation,
                and proven training methods.
              </p>

            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Meet Our Team
            </motion.a>

          </div>
        </motion.div>

        {/* Trainer Statistics */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              number: "45+",
              label: "Certified Trainers",
            },
            {
              number: "18+",
              label: "Years Experience",
            },
            {
              number: "5000+",
              label: "Members Coached",
            },
            {
              number: "98%",
              label: "Success Rate",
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
    