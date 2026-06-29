import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { getCategoryMeta } from "@/lib/categories";

export default function CategoryGrid({ categories }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {categories.map((cat, i) => {
        const meta = getCategoryMeta(cat.id);
        return (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
          >
            <Link
              to={`/materi?category=${cat.id}`}
              data-testid={`category-card-${cat.id}`}
              className="group relative block h-full rounded-3xl p-7 overflow-hidden hover:-translate-y-1.5 transition-all duration-300 shadow-sm hover:shadow-2xl"
              style={{
                background: `linear-gradient(150deg, ${meta.c1}, ${meta.c2})`,
              }}
            >
              {/* glow */}
              <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10 blur-2xl" />

              <div className="relative flex items-start justify-between">
                <div className="w-20 h-20 rounded-2xl bg-white/90 p-2 shadow-lg group-hover:scale-105 transition-transform">
                  <img
                    src={meta.image}
                    alt={meta.label}
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <ArrowUpRight
                  size={22}
                  className="text-white/70 group-hover:text-white group-hover:rotate-45 transition-all"
                />
              </div>

              <p className="relative font-arabic text-3xl text-white/95 mt-5 text-right" dir="rtl">
                {meta.arabic}
              </p>
              <h3 className="relative font-sans text-2xl font-bold text-white mt-1">
                {meta.label}
              </h3>
              <p className="relative text-sm text-white/75 mt-2 leading-relaxed">
                {cat.description}
              </p>
              <span className="relative inline-flex items-center mt-4 text-xs font-bold text-white bg-white/20 rounded-full px-3 py-1">
                {cat.count} materi
              </span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
