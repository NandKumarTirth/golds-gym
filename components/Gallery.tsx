"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const gallery = [
  {
    image: "/images/gallery1.jpg",
    title: "Strength Training",
  },
  {
    image: "/images/gallery2.jpg",
    title: "Cardio Zone",
  },
  {
    image: "/images/gallery3.jpg",
    title: "Personal Training",
  },
  {
    image: "/images/gallery6.jpg",
    title: "CrossFit Training",
  },
  {
    image: "/images/gallery5.jpg",
    title: "Heavy Lifting",
  },
  {
    image: "/images/gallery4.jpg",
    title: "Gym Interior",
  },
  {
    image: "/images/gallery7.jpg",
    title: "Workout Session",
  },
  {
    image: "/images/gallery8.jpg",
    title: "Premium Equipment",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-black py-28"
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
            Gallery
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Inside Our
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Fitness World
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Explore our premium gym environment, world-class equipment,
            energetic workout sessions and inspiring transformation moments.
          </p>
        </motion.div>

        {/* Gallery Grid */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {gallery.map((item, index) => (

            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className={`group relative overflow-hidden rounded-[28px] ${
                index === 0 || index === 5
                  ? "sm:col-span-2 sm:row-span-2 h-[520px]"
                  : "h-[250px]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width:768px)100vw,(max-width:1200px)50vw,25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-90" />

              <div className="absolute bottom-0 left-0 right-0 p-6">

                <h3 className="text-2xl font-black text-white">
                  {item.title}
                </h3>

                <div className="mt-3 h-1 w-14 rounded-full bg-yellow-400 transition-all duration-500 group-hover:w-24" />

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
                Premium Experience
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Train In A
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}World-Class Gym
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Experience modern equipment, motivating trainers, premium
                interiors and an inspiring atmosphere that helps you stay
                focused on your fitness journey every day.
              </p>

            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Visit Our Gym
            </motion.a>

          </div>
        </motion.div>

        {/* Gallery Stats */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              number: "5000+",
              label: "Happy Members",
            },
            {
              number: "100+",
              label: "Premium Machines",
            },
            {
              number: "45+",
              label: "Expert Trainers",
            },
            {
              number: "24/7",
              label: "Gym Support",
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