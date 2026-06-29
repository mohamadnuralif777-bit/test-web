import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, MessagesSquare } from "lucide-react";
import { CATEGORY_META } from "@/lib/categories";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: "easeOut" },
  }),
};

const floatIcons = Object.entries(CATEGORY_META);

export default function Hero({ stats }) {
  return (
    <section
      data-testid="hero-section"
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(1200px 600px at 80% -10%, #14756B 0%, transparent 55%), linear-gradient(135deg, #0A2620 0%, #0F3830 45%, #0E5B57 100%)",
      }}
    >
      {/* gold glow */}
      <div className="absolute -left-20 bottom-0 w-96 h-96 rounded-full bg-gold/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 text-white">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-sm text-gold mb-7"
            >
              <Sparkles size={15} />
              Belajar Islam dengan bantuan AI Tutor
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={1}
              className="font-sans text-5xl sm:text-6xl font-bold leading-[1.08] tracking-tight"
            >
              Tempat tenang untuk{" "}
              <span className="text-gold">menyelami</span> ilmu{" "}
              <span className="text-teal-300">Islam.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="font-arabic text-4xl sm:text-5xl text-gold/95 mt-7 leading-loose text-right"
              dir="rtl"
            >
              اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ
            </motion.p>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="text-lg text-white/75 mt-5 leading-relaxed max-w-xl"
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
              className="flex flex-wrap items-center gap-4 mt-9"
            >
              <Link
                to="/materi"
                data-testid="hero-cta-explore"
                className="inline-flex items-center gap-2 bg-gold text-emerald-deep hover:bg-gold-hover transition-colors rounded-full px-7 py-3.5 text-sm font-bold tracking-wide shadow-lg shadow-gold/20"
              >
                Jelajahi Materi
                <ArrowRight size={17} />
              </Link>
              <button
                data-testid="hero-cta-tutor"
                onClick={() => window.dispatchEvent(new Event("qh-open-tutor"))}
                className="inline-flex items-center gap-2 border border-white/30 hover:bg-white/10 transition-colors rounded-full px-7 py-3.5 text-sm font-bold"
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
              className="flex flex-wrap gap-x-10 gap-y-4 mt-12"
            >
              <Stat value={`${stats?.total_materials ?? "10"}+`} label="Materi interaktif" color="#E7C887" />
              <Stat value="24/7" label="AI Tutor siaga" color="#5EEAD4" />
              <Stat value="Gratis" label="Untuk semua" color="#F9A8C9" />
            </motion.div>
          </div>

          {/* Floating illustration cluster */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="relative h-[420px]">
              {floatIcons.map(([id, meta], i) => {
                const positions = [
                  "top-0 left-10",
                  "top-4 right-6",
                  "top-32 left-0",
                  "top-40 right-16",
                  "bottom-6 left-20",
                  "bottom-0 right-2",
                ];
                return (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, scale: 0.6, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.12, type: "spring", stiffness: 120 }}
                    className={`absolute ${positions[i]} w-28 h-28 rounded-3xl p-2.5 shadow-2xl`}
                    style={{ background: `linear-gradient(145deg, ${meta.c1}, ${meta.c2})` }}
                  >
                    <div className="w-full h-full rounded-2xl bg-white/90 p-1.5">
                      <img src={meta.image} alt={meta.label} className="w-full h-full object-contain" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, color }) {
  return (
    <div>
      <div className="font-sans text-3xl font-bold" style={{ color }}>
        {value}
      </div>
      <div className="text-sm text-white/60 mt-1">{label}</div>
    </div>
  );
}
