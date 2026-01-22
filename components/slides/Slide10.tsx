"use client";

import { motion } from "framer-motion";
import {
  Compass,
  Zap,
  Rocket,
  Globe,
  Handshake,
  ArrowUpRight,
  Sparkles,
  Users,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.3 },
  },
};

const floatUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 1, ease: "easeOut" as const } },
};

const closingPillars = [
  {
    icon: Globe,
    title: "National Expansion",
    desc: "Scaling GoTRUST infrastructure to every province across Vietnam",
    color: "#0055aa",
  },
  {
    icon: Zap,
    title: "Payment Innovation",
    desc: "Leading the first Biometric-first payment revolution in Vietnam",
    color: "#FF5F00",
  },
  {
    icon: Users,
    title: "Universal Inclusion",
    desc: "Bringing digital finance to every citizen via essential services",
    color: "#F79E1B",
  },
];

export default function Slide10() {
  return (
    <SlideTemplate id="slide-10">
      {/* Animated Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Slow zoom background glow */}
        <motion.div
          initial={{ scale: 1, opacity: 0.3 }}
          animate={{ scale: 1.1, opacity: 0.5 }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(0,85,170,0.15)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(255,95,0,0.1)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(247,158,27,0.1)_0%,transparent_70%)] blur-3xl" />
        </motion.div>

        {/* Light trails moving upward */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px bg-gradient-to-t from-transparent via-white/20 to-transparent"
            style={{
              left: `${15 + i * 18}%`,
              height: "150px",
              bottom: "-150px",
            }}
            animate={{
              y: [0, -800],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeOut",
            }}
          />
        ))}

        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 rounded-full bg-white/30"
            style={{
              left: `${10 + i * 12}%`,
              top: `${20 + (i % 4) * 20}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + i * 0.3,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex flex-col items-center justify-center flex-1 text-center"
      >
        {/* Top Badge */}
        <motion.div variants={floatUp} className="flex items-center gap-3 mb-6">
          <Sparkles size={16} className="text-[#F79E1B]" />
          <span className="text-[10px] font-black text-[#F79E1B] tracking-[0.5em] uppercase">
            Vision 2026 & Beyond
          </span>
          <Sparkles size={16} className="text-[#F79E1B]" />
        </motion.div>

        {/* Main Headline */}
        <motion.h2
          variants={scaleIn}
          className="text-6xl font-black text-white mb-4 tracking-tight uppercase leading-tight"
        >
          The Future:{" "}
          <span className="bg-gradient-to-r from-[#0055aa] via-[#FF5F00] to-[#F79E1B] bg-clip-text text-transparent">
            Shaping a Cashless Society
          </span>
          <br />
          Together
        </motion.h2>

        {/* Visionary Statement */}
        <motion.div variants={floatUp} className="max-w-3xl mb-10">
          <p className="text-xl text-slate-300 font-light leading-relaxed">
            Empowering{" "}
            <span className="text-white font-bold">100 Million Citizens</span> with a
            Seamless, Secure, and Digital-First Experience
          </p>
        </motion.div>

        {/* Closing Pillars */}
        <motion.div variants={floatUp} className="flex gap-6 mb-10">
          {closingPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 + idx * 0.15 }}
              className="group relative w-64 p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] hover:border-white/20 transition-all duration-300"
            >
              {/* Top glow line */}
              <div
                className="absolute top-0 left-1/4 right-1/4 h-px opacity-60"
                style={{ background: `linear-gradient(to right, transparent, ${pillar.color}, transparent)` }}
              />

              <div
                className="w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center border border-white/10"
                style={{ background: `linear-gradient(135deg, ${pillar.color}20, ${pillar.color}05)` }}
              >
                <pillar.icon size={22} style={{ color: pillar.color }} />
              </div>

              <h4 className="text-sm font-black text-white uppercase tracking-wide mb-2">
                {pillar.title}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Final Ask / CTA */}
        <motion.div variants={scaleIn} className="mb-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative px-10 py-5 rounded-2xl border-2 border-[#FF5F00]/50 bg-gradient-to-r from-[#FF5F00]/10 via-[#EB001B]/10 to-[#F79E1B]/10 backdrop-blur-sm overflow-hidden group cursor-pointer"
          >
            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,95,0,0.2), transparent)",
              }}
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />

            <div className="relative z-10 flex items-center gap-4">
              <Handshake size={28} className="text-[#FF5F00]" />
              <div className="text-left">
                <p className="text-lg font-black text-white">
                  Let's Partner to Pioneer the Next Generation of Payments
                </p>
                <p className="text-xs text-slate-400">
                  The future of payments in Vietnam is digital, biometric, and inclusive.
                </p>
              </div>
              <ArrowUpRight size={24} className="text-[#FF5F00] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.div>
        </motion.div>

        {/* Leadership Highlight */}
        <motion.div variants={floatUp} className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0055aa] to-[#003366] flex items-center justify-center border-2 border-white/20 shadow-lg">
            <span className="text-white font-black text-sm">TB</span>
          </div>
          <div className="text-left">
            <p className="text-sm text-white font-bold">Presented by Trần Ngọc Bách</p>
            <p className="text-[10px] text-slate-500">CEO, GoTRUST Corporation</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer: Partnership Branding */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative z-10 mt-auto"
      >
        <div className="flex flex-col items-center gap-4">
          {/* Partnership Logos */}
          <div className="flex items-center gap-8">
            {/* GoTRUST Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#0055aa] flex items-center justify-center">
                <Compass size={22} className="text-white" />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight">Go</span>
                <span className="text-xl font-black text-[#0055aa] tracking-tight">TRUST</span>
              </div>
            </div>

            {/* Partnership Symbol */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-gradient-to-r from-[#0055aa] to-transparent" />
              <Rocket size={18} className="text-white/40" />
              <div className="w-8 h-px bg-gradient-to-l from-[#FF5F00] to-transparent" />
            </div>

            {/* MasterCard Logo */}
            <div className="flex items-center gap-3">
              <div className="relative flex items-center">
                <div className="w-8 h-8 rounded-full bg-[#EB001B]" />
                <div className="w-8 h-8 rounded-full bg-[#F79E1B] -ml-3" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">mastercard</span>
            </div>
          </div>

          {/* Final Tagline */}
          <p className="text-[10px] text-slate-600 uppercase tracking-[0.4em]">
            Strategic Partnership 2026
          </p>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
