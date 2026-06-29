import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";
import { getMaterials } from "@/lib/api";
import { getBookmarks } from "@/lib/storage";
import MaterialCard from "@/components/MaterialCard";

export default function Bookmarks() {
  const { data: all = [] } = useQuery({
    queryKey: ["materials", "all"],
    queryFn: () => getMaterials({}),
  });

  const [ids, setIds] = useState(getBookmarks());
  useEffect(() => {
    const sync = () => setIds(getBookmarks());
    window.addEventListener("qh-storage", sync);
    return () => window.removeEventListener("qh-storage", sync);
  }, []);

  const saved = all.filter((m) => ids.includes(m.id));

  return (
    <div data-testid="bookmarks-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <span className="text-sm font-medium text-gold uppercase tracking-widest">
        Koleksi
      </span>
      <h1 className="font-serif text-4xl sm:text-5xl font-bold text-emerald mt-2">
        Bookmark Saya
      </h1>
      <p className="text-muted-foreground mt-3">
        Materi yang kamu simpan untuk dibaca kembali.
      </p>

      {saved.length === 0 ? (
        <div data-testid="bookmarks-empty" className="text-center py-24">
          <span className="grid place-items-center w-16 h-16 rounded-2xl bg-sand text-emerald mx-auto">
            <Bookmark size={28} strokeWidth={1.6} />
          </span>
          <p className="font-serif text-2xl text-emerald mt-6">
            Belum ada materi tersimpan
          </p>
          <p className="text-muted-foreground mt-2">
            Tekan ikon bookmark pada materi untuk menyimpannya di sini.
          </p>
          <Link
            to="/materi"
            className="inline-block mt-6 bg-emerald text-gold rounded-full px-6 py-3 text-sm font-medium hover:bg-emerald-hover transition-colors"
          >
            Jelajahi Materi
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {saved.map((m) => (
            <MaterialCard key={m.id} material={m} />
          ))}
        </div>
      )}
    </div>
  );
}
