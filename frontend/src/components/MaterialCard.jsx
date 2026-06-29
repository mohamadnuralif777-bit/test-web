import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Clock, Bookmark, BookmarkCheck, CheckCircle2 } from "lucide-react";
import { isBookmarked, toggleBookmark, isCompleted } from "@/lib/storage";
import { getCategoryMeta, materialThumb } from "@/lib/categories";

export { CATEGORY_LABELS } from "@/lib/categories";

export default function MaterialCard({ material }) {
  const [marked, setMarked] = useState(false);
  const [done, setDone] = useState(false);
  const meta = getCategoryMeta(material.category);
  const thumb = materialThumb(material);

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
      className="group relative flex flex-col h-full bg-white border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
    >
      {/* Cover */}
      <div
        className="relative h-44 overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${meta.c1}, ${meta.c2})` }}
      >
        <img
          src={thumb}
          alt={material.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-contain p-6 group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />
        <span
          className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold text-white backdrop-blur-sm"
          style={{ backgroundColor: "rgba(0,0,0,0.28)" }}
        >
          {meta.label}
        </span>
        <button
          onClick={onBookmark}
          data-testid={`bookmark-btn-${material.id}`}
          aria-label="Simpan ke bookmark"
          className="absolute top-3 right-3 grid place-items-center w-9 h-9 rounded-full bg-white/90 hover:bg-white transition-colors text-emerald-deep shadow"
        >
          {marked ? (
            <BookmarkCheck size={18} className="text-gold" />
          ) : (
            <Bookmark size={18} strokeWidth={2} />
          )}
        </button>
        {done && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-xs font-bold text-white bg-emerald/90 rounded-full px-2.5 py-1">
            <CheckCircle2 size={13} /> Selesai
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5">
        <p
          className="font-arabic text-3xl text-right leading-loose"
          dir="rtl"
          style={{ color: meta.c1 }}
        >
          {material.title_arabic}
        </p>
        <h3 className="font-sans text-lg font-bold text-ink mt-1 leading-snug">
          {material.title}
        </h3>
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed line-clamp-2 flex-1">
          {material.excerpt}
        </p>
        <div className="flex items-center gap-3 mt-4 pt-3 border-t border-border text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} /> {material.duration} menit
          </span>
          <span className="w-1 h-1 rounded-full bg-border" />
          <span>{material.level}</span>
        </div>
      </div>
    </Link>
  );
}
