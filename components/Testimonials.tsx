"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Fitness Enthusiast",
    image: "/images/client1.avif",
    review:
      "The trainers are highly professional and the gym atmosphere keeps me motivated every day. I've achieved incredible results here.",
  },
  {
    name: "Aman Singh",
    role: "Working Professional",
    image: "/images/client2.jpg",
    review:
      "Amazing equipment, friendly staff and excellent personal training. Definitely one of the best gyms I've ever joined.",
  },
  {
    name: "Priya Verma",
    role: "Bodybuilder",
    image: "/images/client3.jpg",
    review:
      "The premium facilities and workout environment helped me transform my physique. Highly recommended.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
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
            Testimonials
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            What Our
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Members Say
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Real stories from members who transformed their fitness journey
            with our expert coaching and premium facilities.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">

          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -10,
              }}
              className="rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
            >
              <div className="flex items-center gap-5">

                <div className="relative h-20 w-20 overflow-hidden rounded-full">

                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />

                </div>

                <div>

                  <h3 className="text-2xl font-black text-white">
                    {item.name}
                  </h3>

                  <p className="text-yellow-400">
                    {item.role}
                  </p>

                </div>

              </div>

              <div className="mt-6 flex gap-1">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#facc15"
                    className="text-yellow-400"
                  />
                ))}

              </div>

              <p className="mt-6 leading-8 text-gray-400">
                "{item.review}"
              </p>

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
                Join Our Community
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Become Our Next
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}Success Story
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Thousands of members have transformed their lives with our
                expert trainers, premium equipment and motivating atmosphere.
                Start your journey today.
              </p>

            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Join Today
            </motion.a>

          </div>
        </motion.div>

        {/* Statistics */}

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {[
            {
              number: "5000+",
              label: "Happy Members",
            },
            {
              number: "4.9★",
              label: "Average Rating",
            },
            {
              number: "98%",
              label: "Success Rate",
            },
            {
              number: "10+",
              label: "Years Experience",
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