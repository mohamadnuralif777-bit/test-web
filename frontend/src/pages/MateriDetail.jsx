import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Clock,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  List,
  MessagesSquare,
} from "lucide-react";
import { getMaterial } from "@/lib/api";
import {
  isBookmarked,
  toggleBookmark,
  isCompleted,
  toggleCompleted,
} from "@/lib/storage";
import { CATEGORY_LABELS } from "@/components/MaterialCard";

const slug = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\u0600-\u06FF\s-]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 50);

export default function MateriDetail() {
  const { id } = useParams();
  const { data: material, isLoading, isError } = useQuery({
    queryKey: ["material", id],
    queryFn: () => getMaterial(id),
  });

  const contentRef = useRef(null);
  const [toc, setToc] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [marked, setMarked] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (material) {
      setMarked(isBookmarked(material.id));
      setDone(isCompleted(material.id));
    }
  }, [material]);

  // Build Table of Contents from rendered headings (navigation fix)
  useEffect(() => {
    if (!material || !contentRef.current) return;
    const headings = Array.from(
      contentRef.current.querySelectorAll("h2, h3")
    );
    const items = headings.map((h, i) => {
      if (!h.id) h.id = `${slug(h.textContent)}-${i}`;
      return {
        index: i,
        text: h.textContent,
        level: h.tagName === "H2" ? 2 : 3,
      };
    });
    setToc(items);
    setActiveIndex(0);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = headings.indexOf(entry.target);
            if (idx >= 0) setActiveIndex(idx);
          }
        });
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0 }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [material]);

  // Reading progress bar
  useEffect(() => {
    const onScroll = () => {
      const el = contentRef.current;
      if (!el) return;
      const total = el.offsetTop + el.offsetHeight - window.innerHeight;
      const scrolled = window.scrollY - el.offsetTop + window.innerHeight * 0.4;
      const pct = Math.max(0, Math.min(100, (scrolled / (el.offsetHeight)) * 100));
      setProgress(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [material]);

  const scrollTo = (index) => {
    if (!contentRef.current) return;
    const headings = contentRef.current.querySelectorAll("h2, h3");
    const el = headings[index];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveIndex(index);
    }
  };

  if (isLoading)
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-muted-foreground">
        Memuat materi...
      </div>
    );
  if (isError || !material)
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="font-serif text-2xl text-emerald">Materi tidak ditemukan</p>
        <Link to="/materi" className="text-gold mt-4 inline-block">
          Kembali ke daftar materi
        </Link>
      </div>
    );

  return (
    <div data-testid="materi-detail-page">
      {/* Reading progress */}
      <div className="fixed top-[72px] left-0 right-0 z-30 h-1 bg-sand">
        <div
          data-testid="reading-progress-bar"
          className="h-full bg-gold transition-all duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Hero band */}
      <div className="bg-emerald-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <Link
            to={`/materi?category=${material.category}`}
            data-testid="back-link"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-gold transition-colors"
          >
            <ArrowLeft size={16} /> {CATEGORY_LABELS[material.category]}
          </Link>
          <p
            className="font-arabic text-3xl sm:text-4xl text-gold mt-6 text-right leading-loose"
            dir="rtl"
          >
            {material.title_arabic}
          </p>
          <h1
            data-testid="lesson-detail-title"
            className="font-serif text-4xl sm:text-5xl font-bold mt-2 leading-tight max-w-3xl"
          >
            {material.title}
          </h1>
          <div className="flex items-center gap-4 mt-6 text-sm text-white/70">
            <span className="inline-flex items-center gap-1.5">
              <Clock size={15} /> {material.duration} menit
            </span>
            <span className="w-1 h-1 rounded-full bg-white/40" />
            <span>{material.level}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-[1fr_260px] lg:gap-12">
          {/* Content */}
          <article className="min-w-0">
            <div className="flex flex-wrap gap-3 mb-8">
              <button
                data-testid="detail-bookmark-btn"
                onClick={() => setMarked(toggleBookmark(material.id))}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors border ${
                  marked
                    ? "bg-gold text-white border-gold"
                    : "border-border text-emerald hover:bg-sand"
                }`}
              >
                {marked ? <BookmarkCheck size={17} /> : <Bookmark size={17} />}
                {marked ? "Tersimpan" : "Simpan"}
              </button>
              <button
                data-testid="detail-complete-btn"
                onClick={() => setDone(toggleCompleted(material.id))}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors border ${
                  done
                    ? "bg-emerald text-white border-emerald"
                    : "border-border text-emerald hover:bg-sand"
                }`}
              >
                {done ? <CheckCircle2 size={17} /> : <Circle size={17} />}
                {done ? "Selesai dipelajari" : "Tandai selesai"}
              </button>
            </div>

            <div
              ref={contentRef}
              data-testid="lesson-content"
              className="prose-quran max-w-none"
              dangerouslySetInnerHTML={{ __html: material.content_html }}
            />

            <div className="mt-12 p-6 rounded-2xl bg-sand border border-border flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between">
              <div>
                <p className="font-serif text-lg text-emerald font-semibold">
                  Masih ada yang ingin ditanyakan?
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Tanyakan langsung ke AI Tutor seputar materi ini.
                </p>
              </div>
              <button
                data-testid="open-tutor-from-detail"
                onClick={() => window.dispatchEvent(new Event("qh-open-tutor"))}
                className="inline-flex items-center gap-2 bg-emerald text-gold rounded-full px-6 py-3 text-sm font-medium hover:bg-emerald-hover transition-colors shrink-0"
              >
                <MessagesSquare size={17} /> Tanya AI Tutor
              </button>
            </div>
          </article>

          {/* Table of Contents */}
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald mb-4">
                <List size={16} /> Daftar Isi
              </div>
              <nav data-testid="toc-nav" className="space-y-1 border-l border-border">
                {toc.map((item) => (
                  <button
                    key={item.index}
                    data-testid={`toc-link-${item.index}`}
                    onClick={() => scrollTo(item.index)}
                    className={`block w-full text-left text-sm py-1.5 transition-colors -ml-px border-l-2 ${
                      item.level === 3 ? "pl-7" : "pl-4"
                    } ${
                      activeIndex === item.index
                        ? "border-gold text-emerald font-medium"
                        : "border-transparent text-muted-foreground hover:text-emerald"
                    }`}
                  >
                    {item.text}
                  </button>
                ))}
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
