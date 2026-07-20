"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Dumbbell,
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] text-white">

      {/* Background Glow */}

      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-[140px]" />

      <div className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-yellow-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-10">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600">
                <Dumbbell className="text-black" />
              </div>

              <h2 className="text-3xl font-black">
                Gold's
                <span className="text-yellow-400"> Gym</span>
              </h2>

            </div>

            <p className="leading-8 text-gray-400">
              Premium fitness destination with world-class trainers,
              modern equipment and customized workout plans to help
              you achieve your dream physique.
            </p>

            <div className="mt-8 flex gap-4">

              {[
                FaFacebookF,
                FaInstagram,
                FaYoutube,
                FaLinkedinIn,
              ].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{
                    y: -5,
                    scale: 1.1,
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/30 bg-white/5 text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
                >
                  <Icon size={18} />
                </motion.a>
              ))}

            </div>

          </motion.div>

          {/* Quick Links */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .1 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-2xl font-bold">
              Quick Links
            </h3>

            <div className="space-y-4">

              {[
                ["Home", "#home"],
                ["About", "#about"],
                ["Programs", "#programs"],
                ["Trainers", "#trainers"],
                ["Pricing", "#pricing"],
                ["Contact", "#contact"],
              ].map(([name, link]) => (
                <Link
                  key={name}
                  href={link}
                  className="block text-gray-400 transition hover:translate-x-2 hover:text-yellow-400"
                >
                  {name}
                </Link>
              ))}

            </div>

          </motion.div>

          {/* Contact */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-2xl font-bold">
              Contact
            </h3>

            <div className="space-y-5">

              <div className="flex gap-4">
                <Phone className="mt-1 text-yellow-400" />
                <span className="text-gray-400">
                  +91 98765 43210
                </span>
              </div>

              <div className="flex gap-4">
                <Mail className="mt-1 text-yellow-400" />
                <span className="text-gray-400">
                  info@goldgym.com
                </span>
              </div>

              <div className="flex gap-4">
                <MapPin className="mt-1 text-yellow-400" />
                <span className="text-gray-400">
                  Bhagalpur, Bihar, India
                </span>
              </div>

              <div className="flex gap-4">
                <Clock className="mt-1 text-yellow-400" />
                <span className="text-gray-400">
                  Mon - Sat : 6 AM - 10 PM
                </span>
              </div>

            </div>

          </motion.div>
                    {/* Newsletter */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .3 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-6 text-2xl font-bold">
              Newsletter
            </h3>

            <p className="mb-6 leading-7 text-gray-400">
              Subscribe to receive the latest fitness tips, workout
              plans, special offers and gym updates.
            </p>

            <div className="space-y-4">

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="w-full rounded-2xl bg-gradient-to-r from-yellow-400 to-yellow-600 py-4 font-bold text-black shadow-xl shadow-yellow-500/30"
              >
                Subscribe Now
              </motion.button>

            </div>

          </motion.div>

        </div>

        {/* Divider */}

        <div className="my-12 h-px w-full bg-gradient-to-r from-transparent via-yellow-500/30 to-transparent" />

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">

          <p className="text-center text-gray-500">
            © {new Date().getFullYear()} Gold's Gym. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 text-sm">

            <Link
              href="#"
              className="text-gray-500 transition hover:text-yellow-400"
            >
              Privacy Policy
            </Link>

            <Link
              href="#"
              className="text-gray-500 transition hover:text-yellow-400"
            >
              Terms & Conditions
            </Link>

          </div>

          <motion.a
            href="#home"
            whileHover={{
              y: -5,
              scale: 1.1,
            }}
            whileTap={{
              scale: 0.95,
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-yellow-500/30 bg-white/5 text-yellow-400 transition hover:bg-yellow-500 hover:text-black"
          >
            ↑
          </motion.a>

        </div>

      </div>

      {/* Bottom Glow */}

      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

    </footer>
  );
}