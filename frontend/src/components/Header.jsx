import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BookOpen, Bookmark, Search, Menu, X, Sun, Moon } from "lucide-react";
import { getBookmarks } from "@/lib/storage";

const navItems = [
  { to: "/", label: "Beranda", end: true },
  { to: "/materi", label: "Materi" },
];

export default function Header() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [dark, setDark] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark")
  );
  const navigate = useNavigate();

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("qh_theme", next ? "dark" : "light");
    } catch (e) {}
  };

  useEffect(() => {
    const update = () => setCount(getBookmarks().length);
    update();
    window.addEventListener("qh-storage", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("qh-storage", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  const submitSearch = (e) => {
    e.preventDefault();
    navigate(`/materi?search=${encodeURIComponent(q)}`);
    setOpen(false);
  };

  return (
    <header
      data-testid="site-header"
      className="sticky top-0 z-40 backdrop-blur-xl bg-alabaster/80 border-b border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <Link
            to="/"
            data-testid="logo-link"
            className="flex items-center gap-2.5 group"
          >
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-emerald text-gold group-hover:bg-emerald-hover transition-colors">
              <BookOpen size={20} strokeWidth={1.6} />
            </span>
            <span className="font-serif text-xl font-bold text-emerald tracking-tight">
              Quran<span className="text-gold">Hub</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                data-testid={`nav-${item.label.toLowerCase()}`}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-sand text-emerald"
                      : "text-muted-foreground hover:text-emerald"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <form
              onSubmit={submitSearch}
              className="hidden lg:flex items-center bg-sand rounded-full pl-4 pr-1 py-1"
            >
              <Search size={16} className="text-muted-foreground" />
              <input
                data-testid="header-search-input"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cari materi..."
                className="bg-transparent outline-none text-sm px-2 py-1 w-36 placeholder:text-muted-foreground"
              />
            </form>

            <button
              onClick={toggleTheme}
              data-testid="theme-toggle"
              title="Ganti tema"
              className="grid place-items-center w-10 h-10 rounded-full hover:bg-sand transition-colors text-emerald"
            >
              {dark ? <Sun size={20} strokeWidth={1.8} /> : <Moon size={20} strokeWidth={1.8} />}
            </button>

            <Link
              to="/bookmark"
              data-testid="nav-bookmark"
              className="relative grid place-items-center w-10 h-10 rounded-full hover:bg-sand transition-colors text-emerald"
              title="Bookmark"
            >
              <Bookmark size={20} strokeWidth={1.6} />
              {count > 0 && (
                <span
                  data-testid="bookmark-count"
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 grid place-items-center rounded-full bg-gold text-white text-[10px] font-semibold"
                >
                  {count}
                </span>
              )}
            </Link>

            <button
              data-testid="mobile-menu-toggle"
              onClick={() => setOpen((o) => !o)}
              className="md:hidden grid place-items-center w-10 h-10 rounded-full hover:bg-sand transition-colors text-emerald"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-alabaster px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-4 py-2.5 rounded-xl text-sm font-medium ${
                  isActive ? "bg-sand text-emerald" : "text-muted-foreground"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <form onSubmit={submitSearch} className="flex items-center bg-sand rounded-full pl-4 pr-1 py-1 mt-2">
            <Search size={16} className="text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Cari materi..."
              className="bg-transparent outline-none text-sm px-2 py-2 flex-1"
            />
          </form>
        </div>
      )}
    </header>
  );
}
