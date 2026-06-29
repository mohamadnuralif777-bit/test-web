import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { getCategories, getMaterials } from "@/lib/api";
import MaterialCard from "@/components/MaterialCard";

export default function MateriList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "";
  const search = searchParams.get("search") || "";
  const [searchInput, setSearchInput] = useState(search);

  useEffect(() => {
    setSearchInput(search);
  }, [search]);

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
  const { data: materials = [], isLoading } = useQuery({
    queryKey: ["materials", category, search],
    queryFn: () =>
      getMaterials({
        category: category || undefined,
        search: search || undefined,
      }),
  });

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    updateParam("search", searchInput.trim());
  };

  const activeCat = categories.find((c) => c.id === category);

  return (
    <div data-testid="materi-list-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="max-w-2xl">
        <span className="text-sm font-medium text-gold uppercase tracking-widest">
          Perpustakaan
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-emerald mt-2">
          {activeCat ? activeCat.label : search ? `Hasil: "${search}"` : "Semua Materi"}
        </h1>
        {activeCat && (
          <p className="font-arabic text-2xl text-gold mt-2 text-right" dir="rtl">
            {activeCat.label_arabic}
          </p>
        )}
        <p className="text-muted-foreground mt-3">
          Pilih materi dan mulai perjalanan belajarmu.
        </p>
      </div>

      {/* Search */}
      <form onSubmit={submitSearch} className="mt-8 flex items-center bg-white border border-border rounded-full pl-5 pr-2 py-2 max-w-xl">
        <Search size={18} className="text-muted-foreground" />
        <input
          data-testid="materi-search-input"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Cari berdasarkan judul atau topik..."
          className="flex-1 bg-transparent outline-none px-3 py-1.5 text-sm"
        />
        {searchInput && (
          <button
            type="button"
            onClick={() => {
              setSearchInput("");
              updateParam("search", "");
            }}
            className="grid place-items-center w-8 h-8 rounded-full hover:bg-sand text-muted-foreground"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="submit"
          className="bg-emerald text-gold rounded-full px-5 py-2 text-sm font-medium hover:bg-emerald-hover transition-colors"
        >
          Cari
        </button>
      </form>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mt-6">
        <Chip active={!category} onClick={() => updateParam("category", "")} testid="filter-all">
          Semua
        </Chip>
        {categories.map((c) => (
          <Chip
            key={c.id}
            active={category === c.id}
            onClick={() => updateParam("category", c.id)}
            testid={`filter-${c.id}`}
          >
            {c.label}
          </Chip>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-10">
        {isLoading ? (
          <p className="text-muted-foreground">Memuat materi...</p>
        ) : materials.length === 0 ? (
          <div data-testid="empty-state" className="text-center py-20">
            <p className="font-serif text-2xl text-emerald">Belum ada materi</p>
            <p className="text-muted-foreground mt-2">
              Coba ubah kata kunci atau pilih kategori lain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((m) => (
              <MaterialCard key={m.id} material={m} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Chip({ active, onClick, children, testid }) {
  return (
    <button
      onClick={onClick}
      data-testid={testid}
      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
        active
          ? "bg-emerald text-white"
          : "bg-white border border-border text-muted-foreground hover:border-gold hover:text-emerald"
      }`}
    >
      {children}
    </button>
  );
}
