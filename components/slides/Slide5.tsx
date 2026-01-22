"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Activity,
  ShieldCheck,
  Clock,
  Layers,
  CreditCard,
  ArrowRight,
  CheckCircle2,
  Zap,
  Building2,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const valueProps = [
  {
    icon: Clock,
    title: "3-Second Checkout",
    desc: "Reducing outpatient waiting times by up to 80% through instant biometric payment processing.",
    color: "#EB001B",
    stat: "80%",
    statLabel: "Time Saved",
  },
  {
    icon: Layers,
    title: "EMR & HIS Integration",
    desc: "Seamless connection to Electronic Medical Records and Hospital Information Systems.",
    color: "#FF5F00",
    stat: "100%",
    statLabel: "Data Sync",
  },
  {
    icon: ShieldCheck,
    title: "Financial Integrity",
    desc: "Zero-cash handling eliminates fraud risks and manual reconciliation errors.",
    color: "#0055aa",
    stat: "Zero",
    statLabel: "Cash Risk",
  },
  {
    icon: Activity,
    title: "Real-time Settlement",
    desc: "Immediate financial reconciliation and transparency for hospital administration.",
    color: "#F79E1B",
    stat: "24/7",
    statLabel: "Live Data",
  },
];

const journeySteps = [
  { label: "Entry", sublabel: "Registration", icon: Building2 },
  { label: "Checkup", sublabel: "Medical Service", icon: Stethoscope },
  { label: "Auto-Billing", sublabel: "Instant Invoice", icon: Zap },
  { label: "Payment", sublabel: "MasterCard", icon: CreditCard, highlight: true },
];

export default function Slide5() {
  return (
    <SlideTemplate id="slide-5">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#EB001B]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FF5F00]/5 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeInLeft} className="flex items-center gap-6 mb-6">
          <div className="w-16 h-16 bg-[#EB001B] rounded-[1.5rem] flex items-center justify-center text-white shadow-[0_0_40px_rgba(235,0,27,0.3)] border border-white/20">
            <Stethoscope size={32} />
          </div>
          <div>
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase italic">
              MediPay
            </h2>
            <p className="text-[#FF5F00] font-black tracking-widest text-[11px] uppercase">
              Smart Healthcare Transaction Hub
            </p>
          </div>
        </motion.div>

        <motion.p variants={fadeInLeft} className="text-lg text-slate-400 font-light max-w-3xl">
          Transforming Healthcare Payment Infrastructure — Streamlining Hospital Financial Flows through Integrated Digital Solutions
        </motion.p>
      </motion.div>

      {/* Main Content: 2-Column Grid */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-2 gap-10 items-center mt-6"
      >
        {/* Left Column: Strategic Value Props */}
        <div className="space-y-4">
          {valueProps.map((prop) => (
            <motion.div
              key={prop.title}
              variants={fadeInLeft}
              className="group flex gap-5 p-5 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 bg-black shrink-0 group-hover:scale-110 transition-transform"
                style={{ boxShadow: `0 0 20px ${prop.color}20` }}
              >
                <prop.icon size={22} style={{ color: prop.color }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-base font-black text-white uppercase tracking-tight italic">
                    {prop.title}
                  </h4>
                  <div className="text-right">
                    <span className="text-lg font-black" style={{ color: prop.color }}>
                      {prop.stat}
                    </span>
                    <span className="text-[9px] text-slate-500 uppercase tracking-wider ml-1">
                      {prop.statLabel}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{prop.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right Column: Patient Journey Visualization */}
        <motion.div variants={fadeUp} className="relative">
          <div className="p-8 bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden">
            {/* Header */}
            <div className="text-center mb-8">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-2">
                Patient Journey Flow
              </p>
              <h3 className="text-xl font-black text-white uppercase tracking-tight">
                From Entry to Payment in{" "}
                <span className="text-[#FF5F00]">3 Seconds</span>
              </h3>
            </div>

            {/* Journey Steps */}
            <div className="relative flex flex-col gap-4">
              {journeySteps.map((step, idx) => (
                <motion.div
                  key={step.label}
                  variants={scaleIn}
                  className="relative"
                >
                  {/* Connection Line */}
                  {idx < journeySteps.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + idx * 0.2, duration: 0.4 }}
                      className="absolute left-7 top-14 w-0.5 h-8 bg-gradient-to-b from-white/20 to-transparent origin-top"
                    />
                  )}

                  {/* Step Card */}
                  <div
                    className={`flex items-center gap-4 p-4 rounded-2xl border transition-all duration-500 ${
                      step.highlight
                        ? "bg-gradient-to-r from-[#EB001B]/10 via-[#FF5F00]/10 to-[#F79E1B]/10 border-[#FF5F00]/30"
                        : "bg-white/[0.02] border-white/5 hover:border-white/10"
                    }`}
                  >
                    {/* Step Number */}
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center shrink-0 ${
                        step.highlight
                          ? "bg-gradient-to-br from-[#EB001B] to-[#FF5F00] shadow-[0_0_30px_rgba(255,95,0,0.4)]"
                          : "bg-white/5 border border-white/10"
                      }`}
                    >
                      <step.icon
                        size={24}
                        className={step.highlight ? "text-white" : "text-white/60"}
                      />
                    </div>

                    {/* Step Info */}
                    <div className="flex-1">
                      <p
                        className={`text-sm font-black uppercase tracking-tight ${
                          step.highlight ? "text-white" : "text-white/80"
                        }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-[10px] text-slate-500">{step.sublabel}</p>
                    </div>

                    {/* Arrow or Checkmark */}
                    {step.highlight ? (
                      <motion.div
                        animate={{
                          boxShadow: [
                            "0 0 10px rgba(255,95,0,0.3)",
                            "0 0 25px rgba(255,95,0,0.6)",
                            "0 0 10px rgba(255,95,0,0.3)",
                          ],
                        }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="flex items-center gap-2"
                      >
                        <div className="relative w-8 h-5">
                          <div className="absolute left-0 w-5 h-5 rounded-full bg-[#EB001B]" />
                          <div className="absolute right-0 w-5 h-5 rounded-full bg-[#F79E1B] opacity-90" />
                        </div>
                      </motion.div>
                    ) : (
                      <ArrowRight size={16} className="text-white/20" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Completion Badge */}
            <motion.div
              variants={scaleIn}
              className="mt-6 flex items-center justify-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl"
            >
              <CheckCircle2 size={18} className="text-green-500" />
              <span className="text-xs font-bold text-green-400">
                Payment Complete — Receipt Sent Instantly
              </span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer: Trust Indicators */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="bg-gradient-to-b from-white/[0.03] to-transparent p-8 rounded-[2.5rem] border border-white/5">
          <div className="flex justify-between items-center text-center">
            <div className="flex-1">
              <p className="text-[#EB001B] font-black text-4xl mb-2">50+</p>
              <p className="text-slate-600 uppercase text-[9px] tracking-[0.3em] font-black">
                Major Hospitals
              </p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex-1">
              <p className="text-white font-black text-4xl mb-2">5.5M</p>
              <p className="text-slate-600 uppercase text-[9px] tracking-[0.3em] font-black">
                Monthly Transactions
              </p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex-1">
              <p className="text-[#FF5F00] font-black text-4xl mb-2">$High</p>
              <p className="text-slate-600 uppercase text-[9px] tracking-[0.3em] font-black">
                Average Ticket Size
              </p>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex-1">
              <p className="text-[#F79E1B] font-black text-4xl mb-2">3s</p>
              <p className="text-slate-600 uppercase text-[9px] tracking-[0.3em] font-black">
                Checkout Time
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
