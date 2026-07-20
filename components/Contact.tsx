"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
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
            Contact Us
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Let's Start Your
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Fitness Journey
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Have questions? Contact our team today and book your free consultation.
          </p>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* Contact Form */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <h3 className="mb-8 text-3xl font-black text-white">
              Send Message
            </h3>

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <textarea
                rows={5}
                placeholder="Write your message..."
                className="w-full resize-none rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-yellow-600 py-4 text-lg font-bold text-black shadow-xl shadow-yellow-500/30"
              >
                <Send size={20} />
                Send Message
              </motion.button>

            </form>
          </motion.div>

          {/* Contact Info */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl flex gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500 text-black">
                <Phone size={28} />
              </div>

              <div>
                <h4 className="text-2xl font-bold text-white">Phone</h4>
                <p className="mt-2 text-gray-400">+91 98765 43210</p>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl flex gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500 text-black">
                <Mail size={28} />
              </div>

              <div>
                <h4 className="text-2xl font-bold text-white">Email</h4>
                <p className="mt-2 text-gray-400">info@goldgym.com</p>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl flex gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500 text-black">
                <MapPin size={28} />
              </div>

              <div>
                <h4 className="text-2xl font-bold text-white">Location</h4>
                <p className="mt-2 text-gray-400">
                  Bhagalpur, Bihar, India
                </p>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/10 bg-white/5 p-7 backdrop-blur-xl flex gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500 text-black">
                <Clock size={28} />
              </div>

              <div>
                <h4 className="text-2xl font-bold text-white">Opening Hours</h4>
                <p className="mt-2 text-gray-400">
                  Mon - Sat: 6:00 AM - 10:00 PM
                </p>
              </div>
            </div>
                        {/* Google Map */}

            <div className="overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-xl">
              <iframe
                src="https://www.google.com/maps?q=Bhagalpur,Bihar&output=embed"
                width="100%"
                height="320"
                loading="lazy"
                className="border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </motion.div>

        </div>

        {/* CTA */}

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
                Join Today
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-white md:text-5xl">
                Ready To
                <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                  {" "}Transform Yourself?
                </span>
              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-400">
                Contact us today and take the first step toward a healthier,
                stronger and more confident lifestyle with our certified
                trainers and premium facilities.
              </p>

            </div>

            <motion.a
              href="tel:+919876543210"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 px-10 py-5 text-lg font-bold text-black shadow-2xl shadow-yellow-500/30"
            >
              Call Now
            </motion.a>

          </div>
        </motion.div>

      </div>

      {/* Bottom Glow */}

      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

    </section>
  );
}