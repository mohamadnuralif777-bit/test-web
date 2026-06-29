import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Bookmark, BookmarkCheck, CheckCircle2 } from "lucide-react";
import { isBookmarked, toggleBookmark, isCompleted } from "@/lib/storage";

export const CATEGORY_LABELS = {
  tafsir: "Tafsir Al-Qur'an",
  hadits: "Hadits",
  sirah: "Sirah Nabawiyyah",
  fiqih: "Fiqih",
  "kisah-nabi": "Kisah Nabi",
  akhlak: "Akhlak",
};

export default function MaterialCard({ material }) {
  const [marked, setMarked] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const sync = () => {
      setMarked(isBookmarked(material.id));
      setDone(isCompleted(material.id));
    };
    sync();
    window.addEventListener("qh-storage", sync);
    return () => window.removeEventListener("qh-storage", sync);
  }, [material.id]);

  const onBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMarked(toggleBookmark(material.id));
  };

  return (
    <Link
      to={`/materi/${material.id}`}
      data-testid={`material-card-${material.id}`}
      className="group relative flex flex-col h-full bg-white border border-border rounded-2xl p-6 hover:shadow-xl hover:shadow-emerald/5 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-sand text-emerald">
          {CATEGORY_LABELS[material.category] || material.category}
        </span>
        <button
          onClick={onBookmark}
          data-testid={`bookmark-btn-${material.id}`}
          aria-label="Simpan ke bookmark"
          className="grid place-items-center w-8 h-8 rounded-full hover:bg-sand transition-colors text-emerald"
        >
          {marked ? (
            <BookmarkCheck size={18} className="text-gold" />
          ) : (
            <Bookmark size={18} strokeWidth={1.6} />
          )}
        </button>
      </div>

      <p
        className="font-arabic text-2xl text-gold mt-4 text-right leading-loose"
        dir="rtl"
      >
        {material.title_arabic}
      </p>
      <h3 className="font-serif text-lg font-semibold text-emerald mt-1 leading-snug">
        {material.title}
      </h3>
      <p className="text-sm text-muted-foreground mt-2.5 leading-relaxed line-clamp-3 flex-1">
        {material.excerpt}
      </p>

      <div className="flex items-center gap-3 mt-5 pt-4 border-t border-border text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <Clock size={13} /> {material.duration} menit
        </span>
        <span className="w-1 h-1 rounded-full bg-border" />
        <span>{material.level}</span>
        {done && (
          <span className="ml-auto inline-flex items-center gap-1 text-emerald font-medium">
            <CheckCircle2 size={14} className="text-emerald" /> Selesai
          </span>
        )}
      </div>
    </Link>
  );
}
