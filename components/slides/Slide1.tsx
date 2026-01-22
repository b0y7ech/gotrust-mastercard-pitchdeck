"use client";

import { motion } from "framer-motion";
import { Globe2, ShieldCheck, Users, ArrowRight } from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const pillars = [
  {
    icon: Globe2,
    title: "National-scale Digital Infrastructure",
    description:
      "Powering 10,000+ Digital Citizen Stations across Vietnam, delivering government services to 30M+ citizens annually.",
    color: "#0055aa",
  },
  {
    icon: ShieldCheck,
    title: "Government-backed Security",
    description:
      "Integrated with VNeID – Vietnam's official digital identity system, ensuring trust and compliance at every transaction.",
    color: "#FF5F00",
  },
  {
    icon: Users,
    title: "Financial Inclusion via Social Services",
    description:
      "Bridging the unbanked population to modern payment ecosystems through essential public service touchpoints.",
    color: "#EB001B",
  },
];

export default function Slide1() {
  return (
    <SlideTemplate id="slide-1">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,95,0,0.15),transparent_60%)] blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,0,27,0.1),transparent_60%)] blur-3xl" />
      </div>

      {/* Header - Brand Logos */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeUp} className="flex items-center gap-8 mb-12">
          {/* MasterCard Logo */}
          <div className="flex items-center gap-4">
            <div className="relative w-16 h-10">
              <div className="absolute left-0 w-10 h-10 rounded-full bg-[#EB001B]" />
              <div className="absolute right-0 w-10 h-10 rounded-full bg-[#F79E1B] opacity-90" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white uppercase">
              Mastercard
            </span>
          </div>

          <div className="h-10 w-px bg-white/10" />

          {/* GoTrust Logo */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gotrust rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(0,85,170,0.4)] border border-white/20">
              <span className="text-white font-black text-2xl">G</span>
            </div>
            <span className="text-xl font-black tracking-tighter text-gotrust uppercase">
              GoTrust
            </span>
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div variants={fadeUp}>
          <span className="text-white/40 text-xl block mb-4 tracking-[0.2em] uppercase font-black">
            The Gateway to
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6">
            Digital Life
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EB001B] via-[#FF5F00] to-[#F79E1B]">
              Seamless Payments
            </span>
          </h1>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="text-lg text-slate-400 max-w-2xl font-light leading-relaxed mb-10"
        >
          Connecting millions of Vietnamese citizens to global financial services
          and fully digitized social security infrastructure — unlocking a{" "}
          <span className="text-white font-semibold">$12B digital payments opportunity</span>.
        </motion.p>

        <motion.button
          variants={fadeUp}
          className="group relative px-10 py-4 bg-white text-black font-black rounded-full overflow-hidden transition-all duration-300 uppercase tracking-widest text-xs"
        >
          <span className="relative z-10 flex items-center gap-3">
            Explore Ecosystem
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-[#EB001B] to-[#FF5F00] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <span className="flex items-center gap-3">
              Explore Ecosystem
              <ArrowRight size={16} />
            </span>
          </span>
        </motion.button>
      </motion.div>

      {/* Three Pillars */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {pillars.map(({ icon: Icon, title, description, color }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="group relative p-8 bg-white/5 border border-white/5 rounded-[2rem] backdrop-blur-sm transition-all duration-500 hover:bg-white/10 hover:border-white/20"
          >
            {/* Top accent gradient */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem] opacity-60"
              style={{
                background: `linear-gradient(to right, ${color}, transparent)`,
              }}
            />

            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-white/10 bg-black group-hover:scale-110 transition-transform duration-300"
              style={{ boxShadow: `0 0 30px ${color}20` }}
            >
              <Icon size={28} style={{ color }} />
            </div>

            <h3 className="text-lg font-black text-white mb-3 uppercase tracking-tight italic">
              {title}
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed font-light">
              {description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex items-center justify-between border-t border-white/5 pt-6 mt-8"
      >
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">
            Strategic Partnership 2026
          </span>
        </div>
        <span className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em]">
          Confidential – Executive Briefing
        </span>
      </motion.div>
    </SlideTemplate>
  );
}
