"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator } from "lucide-react";

export default function BMI() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [bmi, setBmi] = useState<number | null>(null);
  const [status, setStatus] = useState("");

  const calculateBMI = () => {
    const h = parseFloat(height) / 100;
    const w = parseFloat(weight);

    if (!h || !w) return;

    const value = w / (h * h);
    setBmi(value);

    if (value < 18.5) {
      setStatus("Underweight");
    } else if (value < 25) {
      setStatus("Normal Weight");
    } else if (value < 30) {
      setStatus("Overweight");
    } else {
      setStatus("Obese");
    }
  };

  return (
    <section
      id="bmi"
      className="relative overflow-hidden bg-[#050505] py-28"
    >
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-yellow-500/10 blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-yellow-500/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-yellow-400">
            BMI Calculator
          </span>

          <h2 className="mt-6 text-4xl font-black text-white md:text-6xl">
            Check Your
            <span className="bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
              {" "}Body Mass Index
            </span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-400">
            Calculate your BMI instantly and understand your current fitness level.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
                      {/* BMI Form */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="mb-8 flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-500 text-black">
                <Calculator size={32} />
              </div>

              <div>
                <h3 className="text-3xl font-black text-white">
                  BMI Calculator
                </h3>

                <p className="text-gray-400">
                  Enter your details below.
                </p>
              </div>

            </div>

            <div className="space-y-6">

              <input
                type="number"
                placeholder="Height (cm)"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <input
                type="number"
                placeholder="Weight (kg)"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              />

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-yellow-500"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={calculateBMI}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-yellow-600 py-4 text-lg font-bold text-black shadow-xl shadow-yellow-500/30"
              >
                <Calculator size={22} />
                Calculate BMI
              </motion.button>

            </div>
          </motion.div>
                    {/* Result Card */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
          >
            <div className="flex h-full flex-col justify-center">

              <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[4px] text-yellow-400 w-fit">
                Your Result
              </span>

              <h3 className="mt-6 text-4xl font-black text-white">
                BMI Report
              </h3>

              <p className="mt-4 leading-8 text-gray-400">
                Your Body Mass Index helps you understand whether your weight
                is in a healthy range. It is only a general indicator and
                should not replace professional medical advice.
              </p>

              {bmi !== null ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mt-10 rounded-3xl border border-yellow-500/20 bg-black/40 p-8 text-center"
                >
                  <h4 className="text-lg font-semibold text-gray-400">
                    Your BMI
                  </h4>

                  <h2 className="mt-4 text-6xl font-black text-yellow-400">
                    {bmi.toFixed(1)}
                  </h2>

                  <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-yellow-400" />

                  <p className="mt-6 text-2xl font-bold text-white">
                    {status}
                  </p>

                  <p className="mt-4 text-gray-400">
                    {status === "Normal Weight"
                      ? "Excellent! Maintain your current lifestyle and keep training consistently."
                      : status === "Underweight"
                      ? "Increase your calorie intake with a balanced diet and strength training."
                      : status === "Overweight"
                      ? "Regular exercise and healthy eating can help you reach your ideal weight."
                      : "Consult a fitness coach and nutrition expert to achieve a healthier body composition."}
                  </p>
                </motion.div>
              ) : (
                <div className="mt-10 rounded-3xl border border-dashed border-white/10 p-10 text-center">
                  <Calculator
                    size={60}
                    className="mx-auto text-yellow-500"
                  />

                  <p className="mt-6 text-lg text-gray-400">
                    Enter your details and click
                    <span className="font-semibold text-yellow-400">
                      {" "}Calculate BMI
                    </span>{" "}
                    to see your result.
                  </p>
                </div>
              )}

            </div>
          </motion.div>

        </div>

      </div>

      {/* Bottom Glow */}

      <div className="absolute bottom-0 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

    </section>
  );
}
    