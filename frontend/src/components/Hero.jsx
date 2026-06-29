import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, MessagesSquare } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

export default function Hero({ stats }) {
  return (
    <section
      data-testid="hero-section"
      className="relative overflow-hidden bg-emerald-deep text-white"
    >
      {/* Decorative image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/10559197/pexels-photo-10559197.jpeg"
          alt=""
          className="w-full h-full object-cover opacity-[0.14]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-deep via-emerald-deep/95 to-emerald" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-gold mb-8"
        >
          <Sparkles size={15} />
          Belajar Islam dengan bantuan AI Tutor
        </motion.div>

        <div className="max-w-3xl">
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="font-serif text-5xl sm:text-7xl font-bold leading-[1.05] tracking-tight"
          >
            Tempat tenang untuk{" "}
            <span className="text-gold italic">menyelami</span> ilmu Islam.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="font-arabic text-3xl sm:text-4xl text-gold/90 mt-8 leading-loose text-right"
            dir="rtl"
          >
            اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَق
          </motion.p>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="text-lg text-white/75 mt-6 leading-relaxed max-w-2xl"
          >
            Kisah para nabi, tafsir Al-Qur'an, hadits, dan ajaran Islam
            disajikan interaktif. Ditemani AI Tutor yang siap menjawab
            pertanyaanmu kapan saja.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <Link
              to="/materi"
              data-testid="hero-cta-explore"
              className="inline-flex items-center gap-2 bg-gold text-emerald-deep hover:bg-gold-hover transition-colors rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide"
            >
              Jelajahi Materi
              <ArrowRight size={17} />
            </Link>
            <button
              data-testid="hero-cta-tutor"
              onClick={() => window.dispatchEvent(new Event("qh-open-tutor"))}
              className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 transition-colors rounded-full px-7 py-3.5 text-sm font-medium"
            >
              <MessagesSquare size={17} />
              Tanya AI Tutor
            </button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={5}
            className="flex flex-wrap gap-x-10 gap-y-4 mt-14"
          >
            <Stat value={`${stats?.total_materials ?? "10"}+`} label="Materi interaktif" />
            <Stat value="24/7" label="AI Tutor siaga" />
            <Stat value="Gratis" label="Untuk semua" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }) {
  return (
    <div>
      <div className="font-serif text-3xl font-bold text-gold">{value}</div>
      <div className="text-sm text-white/60 mt-1">{label}</div>
    </div>
  );
}
