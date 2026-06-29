import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import { getCategories, getMaterials, getStats } from "@/lib/api";
import { getCompleted } from "@/lib/storage";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import MaterialCard from "@/components/MaterialCard";

export default function Home() {
  const { data: categories = [] } = useQuery({ queryKey: ["categories"], queryFn: getCategories });
  const { data: featured = [] } = useQuery({
    queryKey: ["materials", "featured"],
    queryFn: () => getMaterials({ featured: true }),
  });
  const { data: stats } = useQuery({ queryKey: ["stats"], queryFn: getStats });

  const [completed, setCompleted] = useState(0);
  useEffect(() => {
    const sync = () => setCompleted(getCompleted().length);
    sync();
    window.addEventListener("qh-storage", sync);
    return () => window.removeEventListener("qh-storage", sync);
  }, []);

  const total = stats?.total_materials || featured.length || 1;
  const pct = Math.min(100, Math.round((completed / total) * 100));

  return (
    <div data-testid="home-page">
      <Hero stats={stats} />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading eyebrow="Jelajahi" title="Kategori Materi" />
        <div className="mt-10">
          <CategoryGrid categories={categories} />
        </div>
      </section>

      {/* Progress band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-emerald text-white p-8 sm:p-12">
          <div className="flex flex-col sm:flex-row sm:items-center gap-8 justify-between relative z-10">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-2 text-gold text-sm">
                <GraduationCap size={18} /> Progress Belajar
              </span>
              <h3 className="font-serif text-3xl font-bold mt-3">
                {completed > 0
                  ? `Kamu telah menyelesaikan ${completed} dari ${total} materi`
                  : "Mulai perjalanan belajarmu hari ini"}
              </h3>
              <p className="text-white/70 mt-3 text-sm leading-relaxed">
                Setiap materi yang kamu tandai selesai akan tercatat di sini.
                Konsisten sedikit demi sedikit, insyaAllah berkah.
              </p>
            </div>
            <div className="shrink-0">
              <div className="font-serif text-6xl font-bold text-gold">{pct}%</div>
              <div className="w-44 h-2.5 rounded-full bg-white/15 mt-3 overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-700"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured materials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between flex-wrap gap-4">
          <SectionHeading eyebrow="Materi Terbaru" title="Pelajaran Pilihan" />
          <Link
            to="/materi"
            data-testid="view-all-materials"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald hover:text-gold transition-colors"
          >
            Lihat semua <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {featured.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <MaterialCard material={m} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div>
      <span className="text-sm font-medium text-gold uppercase tracking-widest">
        {eyebrow}
      </span>
      <h2 className="font-serif text-4xl font-bold text-emerald mt-2">{title}</h2>
    </div>
  );
}
