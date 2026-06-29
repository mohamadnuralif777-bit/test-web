import { Link } from "react-router-dom";
import { BookOpen, Info } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-emerald-deep text-alabaster/80 mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-gold text-emerald-deep">
                <BookOpen size={20} strokeWidth={1.6} />
              </span>
              <span className="font-serif text-xl font-bold text-white">
                Quran<span className="text-gold">Hub</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Tempat tenang untuk menyelami ilmu Islam. Tafsir, hadits, sirah,
              dan ajaran Islam disajikan interaktif, ditemani AI Tutor.
            </p>
            <p className="font-arabic text-2xl text-gold mt-6 leading-loose">
              اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَق
            </p>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-4">Jelajahi</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-gold transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/materi" className="hover:text-gold transition-colors">
                  Semua Materi
                </Link>
              </li>
              <li>
                <Link to="/bookmark" className="hover:text-gold transition-colors">
                  Bookmark Saya
                </Link>
              </li>
              <li>
                <Link to="/admin" data-testid="footer-admin-link" className="hover:text-gold transition-colors">
                  Kelola Materi (Admin)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-4">Tentang</h4>
            <p className="text-sm leading-relaxed">
              Belajar Islam dengan bantuan AI Tutor yang siap menjawab
              pertanyaanmu kapan saja, gratis untuk semua.
            </p>
          </div>
        </div>

        <div
          data-testid="site-disclaimer"
          className="mt-12 rounded-2xl border border-gold/30 bg-gold/10 px-6 py-5 flex items-start gap-3"
        >
          <Info size={20} className="text-gold shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-alabaster/85">
            Website ini dibuat untuk menampung materi-materi agama Islam yang sudah
            disederhanakan penyampaiannya. Untuk pendalaman lebih lanjut, silakan
            bertanya pada ustadz, kyai, atau ulama' yang lebih berkompeten.
          </p>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-alabaster/60">
          <span>© {new Date().getFullYear()} Quran Hub. Dibuat dengan ketulusan.</span>
          <span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
        </div>
      </div>
    </footer>
  );
}
