"use client";

import { motion } from "framer-motion";
import {
  Monitor,
  Map,
  ShieldCheck,
  Zap,
  CreditCard,
  Fingerprint,
  Wifi,
  Camera,
  Cpu,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const zoomIn = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const features = [
  {
    icon: Monitor,
    title: "Public Service Kiosk",
    desc: "Integrating government services, financial transactions, and telehealth consultations — all in one touch.",
    color: "#0055aa",
  },
  {
    icon: Map,
    title: "Digital Tourism Hub",
    desc: "Specialized stations for international and domestic travelers at airports, hotels, and attractions.",
    color: "#FF5F00",
  },
  {
    icon: ShieldCheck,
    title: "Verified Identity",
    desc: "Direct integration with VNeID and Chip-based ID cards for secure, fraud-proof authentication.",
    color: "#EB001B",
  },
];

export default function Slide4() {
  return (
    <SlideTemplate id="slide-4">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#FF5F00]/5 blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={slideInLeft} className="flex items-center gap-4 mb-4">
          <div className="bg-[#FF5F00]/10 text-[#FF5F00] px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.3em]">
            Mastercard x GoTrust Hub
          </div>
        </motion.div>

        <motion.h2 variants={slideInLeft} className="text-5xl font-black text-white mb-3 tracking-tighter uppercase">
          Digital Citizen Station
        </motion.h2>

        <motion.p variants={slideInLeft} className="text-lg text-slate-400 font-light max-w-2xl">
          The Physical-to-Digital Touchpoint — Deploying Smart Infrastructure for National-Scale Digital Payments
        </motion.p>
      </motion.div>

      {/* Main Content: 2-Column Layout */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-2 gap-12 items-center mt-8"
      >
        {/* Left Column: Features */}
        <div className="space-y-6">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              variants={slideInLeft}
              className="group flex gap-6 p-6 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 bg-black shrink-0 group-hover:scale-110 transition-transform"
                style={{ boxShadow: `0 0 25px ${feature.color}20` }}
              >
                <feature.icon size={24} style={{ color: feature.color }} />
              </div>
              <div>
                <h4 className="text-lg font-black text-white uppercase tracking-tight italic mb-2">
                  {feature.title}
                </h4>
                <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
              </div>
            </motion.div>
          ))}

          {/* Authentication Features */}
          <motion.div variants={slideInLeft} className="grid grid-cols-2 gap-4 mt-4">
            <div className="flex gap-3 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <Fingerprint size={20} className="text-[#0055aa] shrink-0" />
              <p className="text-[11px] text-slate-400">VNeID & Chip CCCD Authentication</p>
            </div>
            <div className="flex gap-3 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <Zap size={20} className="text-[#FF5F00] shrink-0" />
              <p className="text-[11px] text-slate-400">Contactless & Biometric Payments</p>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Hardware Visualization */}
        <motion.div variants={zoomIn} className="relative flex items-center justify-center">
          {/* Glow Background */}
          <div className="absolute inset-0 bg-blue-600/5 blur-[80px] rounded-full" />

          {/* 3D Station Mockup */}
          <div className="relative w-full max-w-[400px] aspect-[3/4]">
            {/* Main Station Body */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-slate-800/80 to-slate-900/90 rounded-[3rem] border border-white/10 overflow-hidden"
              style={{
                boxShadow: "0 50px 100px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
                transform: "perspective(1000px) rotateY(-5deg) rotateX(2deg)",
              }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FF5F00] to-transparent opacity-60" />

              {/* Screen Area */}
              <div className="absolute top-8 left-6 right-6 h-[45%] bg-gradient-to-b from-slate-900 to-black rounded-2xl border border-white/10 overflow-hidden">
                {/* Screen Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0055aa] to-[#003366] flex items-center justify-center mb-3 shadow-lg">
                    <span className="text-white font-black text-xl">G</span>
                  </div>
                  <p className="text-[10px] font-black text-white/60 uppercase tracking-widest">
                    Digital Citizen Station
                  </p>
                  <div className="mt-4 flex gap-2">
                    <div className="w-8 h-1 bg-[#0055aa] rounded-full" />
                    <div className="w-8 h-1 bg-white/20 rounded-full" />
                    <div className="w-8 h-1 bg-white/20 rounded-full" />
                  </div>
                </div>

                {/* Scan line effect */}
                <motion.div
                  animate={{ y: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-8 bg-gradient-to-b from-transparent via-[#0055aa]/10 to-transparent"
                />
              </div>

              {/* Camera Module */}
              <div className="absolute top-[58%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-black border-2 border-white/20 flex items-center justify-center">
                  <Camera size={20} className="text-white/40" />
                </div>
                <p className="text-[8px] text-white/30 uppercase tracking-widest">Face ID</p>
              </div>

              {/* Payment Module - MasterCard Tap & Go */}
              <motion.div
                animate={{ boxShadow: ["0 0 20px rgba(255,95,0,0.3)", "0 0 40px rgba(255,95,0,0.5)", "0 0 20px rgba(255,95,0,0.3)"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-20 left-6 right-6 h-20 bg-gradient-to-r from-slate-800 to-slate-700 rounded-xl border border-white/20 overflow-hidden"
              >
                <div className="absolute inset-0 flex items-center justify-between px-4">
                  {/* Tap Icon */}
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Wifi size={24} className="text-[#FF5F00] rotate-90" />
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <Wifi size={32} className="text-[#FF5F00]/30 rotate-90" />
                      </motion.div>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-white uppercase tracking-wider">Tap & Go</p>
                      <p className="text-[8px] text-white/50">Contactless Payment</p>
                    </div>
                  </div>

                  {/* MasterCard Logo */}
                  <div className="flex items-center gap-2">
                    <div className="relative w-10 h-6">
                      <div className="absolute left-0 w-6 h-6 rounded-full bg-[#EB001B]" />
                      <div className="absolute right-0 w-6 h-6 rounded-full bg-[#F79E1B] opacity-90" />
                    </div>
                  </div>
                </div>

                {/* Glow line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF5F00] to-transparent" />
              </motion.div>

              {/* Bottom Tech Label */}
              <div className="absolute bottom-6 left-0 right-0 flex justify-center">
                <div className="flex items-center gap-2 px-4 py-1 bg-white/5 rounded-full">
                  <Cpu size={12} className="text-white/40" />
                  <span className="text-[8px] font-bold text-white/40 uppercase tracking-widest">
                    GoTrust OS v3.0
                  </span>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute -right-4 top-1/4 px-4 py-2 bg-gradient-to-r from-[#EB001B] to-[#FF5F00] rounded-xl shadow-2xl"
            >
              <div className="flex items-center gap-2">
                <CreditCard size={16} className="text-white" />
                <span className="text-[10px] font-black text-white uppercase tracking-wider">
                  MC Certified
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer Key Message */}
      <motion.div
        variants={slideInLeft}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="p-6 bg-gradient-to-r from-[#EB001B] via-[#FF5F00] to-[#F79E1B] rounded-2xl shadow-2xl">
          <p className="text-sm font-black uppercase tracking-[0.15em] text-white text-center">
            Converting Public Service Points into Global MasterCard Acceptance Zones
          </p>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
