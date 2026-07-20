"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "₹1,499",
    duration: "/month",
    featured: false,
    features: [
      "Gym Access",
      "Locker Facility",
      "Free Wi-Fi",
      "Basic Equipment",
      "1 Fitness Assessment",
    ],
  },
  {
    name: "Pro",
    price: "₹2,499",
    duration: "/month",
    featured: true,
    features: [
      "Everything in Basic",
      "Personal Trainer",
      "Diet Plan",
      "Cardio + Strength Zone",
      "Steam Bath",
      "Monthly Progress Tracking",
    ],
  },
  {
    name: "Elite",
    price: "₹3,999",
    duration: "/month",
    featured: false,
    features: [
      "Everything in Pro",
      "Unlimited Group Classes",
      "VIP Lounge",
      "Priority Support",
      "Recovery Session",
      "Premium Fitness Kit",
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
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
            Membership Plans
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Choose Your
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Membership
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Flexible membership plans designed for every fitness level.
            Start your transformation with the plan that suits you best.
          </p>
        </motion.div>

        {/* Pricing Cards */}

        <div className="grid gap-8 lg:grid-cols-3">
                      {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                scale: 1.02,
              }}
              className={`relative overflow-hidden rounded-[32px] border backdrop-blur-xl transition-all duration-500 ${
                plan.featured
                  ? "border-yellow-500 bg-gradient-to-b from-yellow-500/15 to-black shadow-2xl shadow-yellow-500/20"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {/* Featured Badge */}

              {plan.featured && (
                <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-yellow-500 px-4 py-2 text-sm font-bold text-black">
                  <Star size={16} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <div className="p-10">

                <h3 className="text-3xl font-black text-white">
                  {plan.name}
                </h3>

                <div className="mt-6 flex items-end">

                  <span className="text-5xl font-black text-yellow-400">
                    {plan.price}
                  </span>

                  <span className="ml-2 mb-1 text-gray-400">
                    {plan.duration}
                  </span>

                </div>

                <div className="mt-10 space-y-5">

                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-4"
                    >
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-yellow-500 text-black">
                        <Check size={16} />
                      </div>

                      <span className="text-gray-300">
                        {feature}
                      </span>
                    </div>
                  ))}

                </div>

                <motion.a
                  href="#contact"
                  whileHover={{
                    scale: 1.05,
                  }}
                  whileTap={{
                    scale: 0.95,
                  }}
                  className={`mt-10 flex w-full items-center justify-center rounded-full px-8 py-4 text-lg font-bold transition ${
                    plan.featured
                      ? "bg-gradient-to-r from-yellow-400 to-yellow-600 text-black shadow-xl shadow-yellow-500/30"
                      : "border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black"
                  }`}
                >
                  Join Now
                </motion.a>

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
                Limited Time Offer
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Start Today &
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}Transform Yourself
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Join today and get access to premium equipment, certified
                trainers, personalized workout plans, and an energetic fitness
                community that keeps you motivated every day.
              </p>

            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Become a Member
            </motion.a>

          </div>
        </motion.div>

        </div>

    </section>
  );
}
       