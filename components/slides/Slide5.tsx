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
    title: "Check-in Convenience",
    desc: "Register for medical services quickly via mobile app or Kiosk, authenticate with facial recognition, and pay instantly.",
    color: "#EB001B",
    stat: "<3s",
    statLabel: "Check-in Time",
  },
  {
    icon: ShieldCheck,
    title: "Payment Guarantee",
    desc: "Top up your hospital account in advance for seamless, non-stop care. Supports payment guarantee flows on MediPay app. Roadmap: Co-branded Mastercard for offline non-stop hospital payments.",
    color: "#0055aa",
    stat: "New",
    statLabel: "Guarantee",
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
    icon: Activity,
    title: "Real-time Settlement",
    desc: "Immediate financial reconciliation and transparency for hospital administration.",
    color: "#F79E1B",
    stat: "24/7",
    statLabel: "Live Data",
  },
];

const journeySteps = [
  { label: "Registration", sublabel: "Via mobile app or Kiosk (smart reception)", icon: Building2 },
  { label: "Checkup", sublabel: "Can be done at Digital Citizen Station (GoTrust)", icon: Stethoscope },
  { label: "Auto-Billing", sublabel: "Instant Invoice", icon: Zap },
  { label: "Payment", sublabel: "MasterCard & VietQR", icon: CreditCard, highlight: true },
];

export default function Slide5() {
  return (
    <SlideTemplate id="slide-5">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#EB001B]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#FF5F00]/5 blur-[120px] rounded-full" />
      </div>

      {/* Header - Compacted */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeInLeft} className="flex items-center gap-5 mb-4">
          <div className="w-16 h-16 bg-[#EB001B] rounded-[1.5rem] flex items-center justify-center text-white shadow-[0_0_40px_rgba(235,0,27,0.3)] border border-white/20">
            <Stethoscope size={32} />
          </div>
          <div>
            <h2 className="text-6xl font-black text-white tracking-tighter uppercase italic">
              MediPay
            </h2>
            <p className="text-[#FF5F00] font-black tracking-widest text-base uppercase">
              Smart Healthcare Transaction Hub
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content: 9-Column Grid with 4/9 - 1/9 - 4/9 ratio */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-9 gap-4 items-stretch mt-4"
      >
        {/* Left Column: Strategic Value Props (4/9) */}
        <div className="col-span-4 flex flex-col gap-5">
          <motion.p variants={fadeInLeft} className="text-xl text-slate-300 font-light leading-snug mb-1 border-l-4 border-[#EB001B] pl-5 py-1">
            Transforming Healthcare Payment Infrastructure — Streamlining Hospital Financial Flows through Integrated Digital Solutions
          </motion.p>

          <div className="space-y-4 flex-1 flex flex-col justify-between">
            {valueProps.map((prop) => (
              <motion.div
                key={prop.title}
                variants={fadeInLeft}
                className="group flex gap-5 p-5 bg-white/[0.03] border border-white/5 rounded-[1.8rem] hover:bg-white/[0.06] hover:border-white/15 transition-all duration-300 flex-1 flex flex-col justify-center"
              >
                <div className="flex items-center gap-4 mb-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 bg-black shrink-0 group-hover:scale-110 transition-transform shadow-[0_0_25px_rgba(255,255,255,0.05)]"
                    style={{ boxShadow: `0 0 20px ${prop.color}30` }}
                  >
                    <prop.icon size={24} style={{ color: prop.color }} />
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <h4 className="text-xl font-black text-white uppercase tracking-tight italic">
                      {prop.title}
                    </h4>
                    <div className="text-right">
                      <span className="text-xl font-black" style={{ color: prop.color }}>
                        {prop.stat}
                      </span>
                      <span className="text-xs text-slate-400 uppercase tracking-widest ml-3">
                        {prop.statLabel}
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-[17px] text-slate-300 leading-relaxed opacity-90 pl-0.5">{prop.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Middle Column: Images stacked vertically (1/9) */}
        <div className="col-span-1 flex flex-col gap-6">
          {/* MediPay App Image */}
          <motion.div
            variants={fadeUp}
            className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#EB001B]/10 to-transparent border border-[#EB001B]/30 p-1 group"
          >
            <img
              src="/images/medipay_app.png"
              alt="MediPay App"
              className="w-full h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute top-2 left-2 bg-[#EB001B]/80 backdrop-blur-md text-white px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider">
              App
            </div>
          </motion.div>

          {/* MediPay Kiosk Image */}
          <motion.div
            variants={fadeUp}
            className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FF5F00]/10 to-transparent border border-[#FF5F00]/30 p-1 group"
          >
            <img
              src="/images/medipay_kiosk.png"
              alt="MediPay Kiosk"
              className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-2 left-2 bg-[#FF5F00]/80 backdrop-blur-md text-white px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-wider">
              Kiosk
            </div>
          </motion.div>
        </div>

        {/* Right Column: Patient Journey Visualization (4/9) */}
        <motion.div variants={fadeUp} className="col-span-4 relative h-full">
          <div className="h-full p-8 bg-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="text-center mb-10">
              <p className="text-sm font-black text-slate-400 uppercase tracking-[0.3em] mb-2">
                Patient Journey Flow
              </p>
              <h3 className="text-3xl font-black text-white uppercase tracking-tight">
                From Entry to Payment in{" "}
                <span className="text-[#FF5F00]">3 Seconds</span>
              </h3>
            </div>

            {/* Journey Steps */}
            <div className="relative flex flex-col gap-5 flex-1 justify-center">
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
                      className="absolute left-8 top-16 w-0.5 h-10 bg-gradient-to-b from-white/20 to-transparent origin-top"
                    />
                  )}

                  {/* Step Card */}
                  <div
                    className={`flex items-center gap-5 p-5 rounded-2xl border transition-all duration-500 ${step.highlight
                      ? "bg-gradient-to-r from-[#EB001B]/10 via-[#FF5F00]/10 to-[#F79E1B]/10 border-[#FF5F00]/30"
                      : "bg-white/[0.02] border-white/5 hover:border-white/10"
                      }`}
                  >
                    {/* Step Number */}
                    <div
                      className={`w-16 h-16 rounded-xl flex items-center justify-center shrink-0 ${step.highlight
                        ? "bg-gradient-to-br from-[#EB001B] to-[#FF5F00] shadow-[0_0_30px_rgba(255,95,0,0.4)]"
                        : "bg-white/5 border border-white/10"
                        }`}
                    >
                      <step.icon
                        size={28}
                        className={step.highlight ? "text-white" : "text-white/60"}
                      />
                    </div>

                    {/* Step Info */}
                    <div className="flex-1">
                      <p
                        className={`text-2xl font-black uppercase tracking-tight ${step.highlight ? "text-white" : "text-white/80"
                          }`}
                      >
                        {step.label}
                      </p>
                      <p className="text-xl text-slate-400">{step.sublabel}</p>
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
                        <div className="relative w-10 h-6">
                          <div className="absolute left-0 w-6 h-6 rounded-full bg-[#EB001B]" />
                          <div className="absolute right-0 w-6 h-6 rounded-full bg-[#F79E1B] opacity-90" />
                        </div>
                      </motion.div>
                    ) : (
                      <ArrowRight size={20} className="text-white/20" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Completion Badge */}
            <motion.div
              variants={scaleIn}
              className="mt-8 flex items-center justify-center gap-4 p-4 bg-green-500/10 border border-green-500/20 rounded-xl"
            >
              <CheckCircle2 size={22} className="text-green-500" />
              <span className="text-lg font-bold text-green-400">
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
        className="relative z-10 mt-8"
      >
        <div className="bg-gradient-to-b from-white/[0.03] to-transparent p-10 rounded-[2.5rem] border border-white/5">
          <div className="flex justify-between items-center text-center">
            <div className="flex-1">
              <p className="text-[#EB001B] font-black text-5xl mb-2">288+</p>
              <p className="text-slate-400 uppercase text-sm tracking-[0.3em] font-black">
                Hospitals Nationwide
              </p>
            </div>
            <div className="w-px h-16 bg-white/10" />
            <div className="flex-1">
              <p className="text-white font-black text-5xl mb-2">~$4M</p>
              <p className="text-slate-400 uppercase text-sm tracking-[0.3em] font-black">
                ≈100B VND/month
              </p>
            </div>
            <div className="w-px h-16 bg-white/10" />
            <div className="flex-1">
              <p className="text-[#FF5F00] font-black text-5xl mb-2">$High</p>
              <p className="text-slate-400 uppercase text-sm tracking-[0.3em] font-black">
                Avg. Ticket Size
              </p>
            </div>
            <div className="w-px h-16 bg-white/10" />
            <div className="flex-1">
              <p className="text-[#F79E1B] font-black text-5xl mb-2">100K+</p>
              <p className="text-slate-400 uppercase text-sm tracking-[0.3em] font-black">
                Monthly Users
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
