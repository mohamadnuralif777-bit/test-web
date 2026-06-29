import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BookOpen,
  ScrollText,
  Compass,
  Scale,
  Sparkles,
  HeartHandshake,
  ArrowUpRight,
} from "lucide-react";

const ICONS = {
  "book-open": BookOpen,
  "scroll-text": ScrollText,
  compass: Compass,
  scale: Scale,
  sparkles: Sparkles,
  "heart-handshake": HeartHandshake,
};

export default function CategoryGrid({ categories }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
      {categories.map((cat, i) => {
        const Icon = ICONS[cat.icon] || BookOpen;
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
              className="group block h-full bg-white border border-border rounded-2xl p-7 hover:shadow-xl hover:shadow-emerald/5 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <span className="grid place-items-center w-12 h-12 rounded-xl bg-sand text-emerald group-hover:bg-emerald group-hover:text-gold transition-colors">
                  <Icon size={22} strokeWidth={1.6} />
                </span>
                <ArrowUpRight
                  size={20}
                  className="text-muted-foreground group-hover:text-gold transition-colors"
                />
              </div>
              <p className="font-arabic text-2xl text-gold mt-5 text-right" dir="rtl">
                {cat.label_arabic}
              </p>
              <h3 className="font-serif text-xl font-semibold text-emerald mt-1">
                {cat.label}
              </h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                {cat.description}
              </p>
              <span className="inline-block mt-4 text-xs font-medium text-gold">
                {cat.count} materi
              </span>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
