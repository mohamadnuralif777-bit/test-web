import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Upload,
  Save,
  Trash2,
  Plus,
  Pencil,
  Eye,
  LogOut,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import {
  getCategories,
  getMaterials,
  getMaterial,
  verifyAdmin,
  createMaterial,
  updateMaterial,
  deleteMaterial,
} from "@/lib/api";
import { CATEGORY_LABELS } from "@/components/MaterialCard";
import MaterialContent, { isFullDocument } from "@/components/MaterialContent";

const TOKEN_KEY = "qh_admin_token";
const LEVELS = ["Pemula", "Menengah", "Lanjutan"];

const emptyForm = {
  id: null,
  title: "",
  title_arabic: "",
  category: "tafsir",
  level: "Pemula",
  duration: 15,
  excerpt: "",
  thumbnail: "",
  content_html: "",
};

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem(TOKEN_KEY) || "");
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [categories, setCategories] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  // Verify stored token on mount
  useEffect(() => {
    (async () => {
      if (!token) {
        setChecking(false);
        return;
      }
      try {
        await verifyAdmin(token);
        setAuthed(true);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
        setToken("");
      } finally {
        setChecking(false);
      }
    })();
  }, [token]);

  const loadData = async () => {
    const [cats, mats] = await Promise.all([getCategories(), getMaterials({})]);
    setCategories(cats);
    setMaterials(mats);
  };

  useEffect(() => {
    if (authed) loadData();
  }, [authed]);

  const flash = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      await verifyAdmin(loginInput.trim());
      localStorage.setItem(TOKEN_KEY, loginInput.trim());
      setToken(loginInput.trim());
      setAuthed(true);
    } catch {
      setLoginError("Token admin salah. Coba lagi.");
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken("");
    setAuthed(false);
  };

  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const resetForm = () => setForm(emptyForm);

  const editMaterial = async (id) => {
    const full = await getMaterial(id);
    setForm({
      id: full.id,
      title: full.title || "",
      title_arabic: full.title_arabic || "",
      category: full.category || "tafsir",
      level: full.level || "Pemula",
      duration: full.duration || 15,
      excerpt: full.excerpt || "",
      thumbnail: full.thumbnail || "",
      content_html: full.content_html || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    let title = "";
    try {
      const doc = new DOMParser().parseFromString(text, "text/html");
      const h1 = doc.querySelector("h1");
      const titleTag = doc.querySelector("title");
      title = (h1?.textContent || titleTag?.textContent || file.name.replace(/\.html?$/i, "")).trim();
    } catch {
      title = file.name.replace(/\.html?$/i, "");
    }
    // Keep the FULL original HTML so its own CSS/JS/design is preserved.
    setForm((f) => ({
      ...f,
      title: f.title || title,
      content_html: text,
    }));
    flash("File HTML dimuat (desain & interaktivitas asli dipertahankan)");
    e.target.value = "";
  };

  const save = async () => {
    if (!form.title.trim() || !form.content_html.trim()) {
      flash("Judul dan konten HTML wajib diisi");
      return;
    }
    setSaving(true);
    try {
      if (form.id) {
        await updateMaterial(form.id, form, token);
        flash("Materi diperbarui");
      } else {
        await createMaterial(form, token);
        flash("Materi berhasil dipublikasikan");
      }
      await loadData();
      resetForm();
    } catch (err) {
      flash(err?.response?.data?.detail || "Gagal menyimpan");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Hapus materi ini?")) return;
    await deleteMaterial(id, token);
    await loadData();
    if (form.id === id) resetForm();
    flash("Materi dihapus");
  };

  if (checking) {
    return (
      <div className="min-h-[60vh] grid place-items-center text-muted-foreground">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-[70vh] grid place-items-center px-4">
        <form
          onSubmit={handleLogin}
          data-testid="admin-login-form"
          className="w-full max-w-sm bg-white border border-border rounded-2xl p-8"
        >
          <span className="grid place-items-center w-12 h-12 rounded-xl bg-emerald text-gold mx-auto">
            <ShieldCheck size={24} />
          </span>
          <h1 className="font-serif text-2xl font-bold text-emerald text-center mt-5">
            Admin Quran Hub
          </h1>
          <p className="text-sm text-muted-foreground text-center mt-1">
            Masukkan token admin untuk mengelola materi.
          </p>
          <input
            data-testid="admin-token-input"
            type="password"
            value={loginInput}
            onChange={(e) => setLoginInput(e.target.value)}
            placeholder="Token admin"
            className="w-full mt-6 bg-sand rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 ring-gold"
          />
          {loginError && (
            <p data-testid="admin-login-error" className="text-sm text-destructive mt-2">
              {loginError}
            </p>
          )}
          <button
            type="submit"
            data-testid="admin-login-submit"
            className="w-full mt-4 bg-emerald text-gold rounded-full py-3 text-sm font-medium hover:bg-emerald-hover transition-colors"
          >
            Masuk
          </button>
          <Link to="/" className="block text-center text-xs text-muted-foreground mt-4 hover:text-emerald">
            ← Kembali ke beranda
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div data-testid="admin-page" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <span className="text-sm font-medium text-gold uppercase tracking-widest">
            Dashboard
          </span>
          <h1 className="font-serif text-4xl font-bold text-emerald mt-1">
            Kelola Materi
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetForm}
            data-testid="admin-new-btn"
            className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 text-sm font-medium text-emerald hover:bg-sand transition-colors"
          >
            <Plus size={16} /> Materi Baru
          </button>
          <button
            onClick={logout}
            data-testid="admin-logout-btn"
            className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-sand transition-colors"
          >
            <LogOut size={16} /> Keluar
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8 mt-8">
        {/* Editor */}
        <div className="space-y-5">
          <div className="bg-white border border-border rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-semibold text-emerald">
                {form.id ? "Edit Materi" : "Tambah Materi"}
              </h2>
              <label
                data-testid="admin-upload-html"
                className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-emerald bg-sand rounded-full px-4 py-2 hover:bg-gold/20 transition-colors"
              >
                <Upload size={16} /> Upload HTML
                <input type="file" accept=".html,.htm,text/html" onChange={onFile} className="hidden" />
              </label>
            </div>

            <Field label="Judul">
              <input
                data-testid="admin-field-title"
                value={form.title}
                onChange={(e) => setField("title", e.target.value)}
                className="input"
                placeholder="cth. Tafsir Surah Al-Fatihah"
              />
            </Field>

            <Field label="Judul Arab">
              <input
                data-testid="admin-field-title-arabic"
                value={form.title_arabic}
                onChange={(e) => setField("title_arabic", e.target.value)}
                className="input font-arabic text-right text-xl"
                dir="rtl"
                placeholder="تَفْسِيرُ سُورَةِ الْفَاتِحَة"
              />
            </Field>

            <div className="grid grid-cols-3 gap-3">
              <Field label="Kategori">
                <select
                  data-testid="admin-field-category"
                  value={form.category}
                  onChange={(e) => setField("category", e.target.value)}
                  className="input"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Level">
                <select
                  data-testid="admin-field-level"
                  value={form.level}
                  onChange={(e) => setField("level", e.target.value)}
                  className="input"
                >
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Durasi (menit)">
                <input
                  data-testid="admin-field-duration"
                  type="number"
                  value={form.duration}
                  onChange={(e) => setField("duration", parseInt(e.target.value) || 0)}
                  className="input"
                />
              </Field>
            </div>

            <Field label="Ringkasan (opsional, otomatis dari konten jika kosong)">
              <textarea
                data-testid="admin-field-excerpt"
                value={form.excerpt}
                onChange={(e) => setField("excerpt", e.target.value)}
                rows={2}
                className="input resize-none"
              />
            </Field>

            <Field label="Thumbnail (URL gambar, opsional — default ikon kategori)">
              <input
                data-testid="admin-field-thumbnail"
                value={form.thumbnail}
                onChange={(e) => setField("thumbnail", e.target.value)}
                className="input"
                placeholder="https://..."
              />
            </Field>

            <Field label="Konten HTML">
              <textarea
                data-testid="admin-field-content"
                value={form.content_html}
                onChange={(e) => setField("content_html", e.target.value)}
                rows={12}
                className="input font-mono text-xs leading-relaxed"
                placeholder="<h2>Pendahuluan</h2>\n<p>...</p>"
              />
            </Field>

            <div className="flex items-center gap-3">
              <button
                onClick={save}
                disabled={saving}
                data-testid="admin-save-btn"
                className="inline-flex items-center gap-2 bg-emerald text-gold rounded-full px-6 py-3 text-sm font-medium hover:bg-emerald-hover transition-colors disabled:opacity-50"
              >
                {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                {form.id ? "Simpan Perubahan" : "Publikasikan"}
              </button>
              {form.id && (
                <button
                  onClick={resetForm}
                  className="text-sm text-muted-foreground hover:text-emerald"
                >
                  Batal edit
                </button>
              )}
            </div>
          </div>

          {/* Live preview */}
          <div className="bg-white border border-border rounded-2xl p-6">
            <div className="flex items-center gap-2 text-sm font-medium text-emerald mb-4">
              <Eye size={16} /> Pratinjau
              {isFullDocument(form.content_html) && (
                <span className="text-xs text-gold font-normal">
                  · dokumen interaktif (desain asli dipertahankan)
                </span>
              )}
            </div>
            {!isFullDocument(form.content_html) && (
              <>
                {form.title_arabic && (
                  <p className="font-arabic text-2xl text-gold text-right" dir="rtl">
                    {form.title_arabic}
                  </p>
                )}
                <h3 className="font-serif text-2xl font-bold text-emerald mb-4">
                  {form.title || "Judul materi"}
                </h3>
              </>
            )}
            <div data-testid="admin-preview">
              <MaterialContent
                html={
                  form.content_html || "<p>Konten akan tampil di sini...</p>"
                }
              />
            </div>
          </div>
        </div>

        {/* Material list */}
        <div>
          <div className="bg-white border border-border rounded-2xl p-6 sticky top-24">
            <h2 className="font-serif text-xl font-semibold text-emerald mb-4">
              Daftar Materi ({materials.length})
            </h2>
            <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
              {materials.map((m) => (
                <div
                  key={m.id}
                  data-testid={`admin-material-row-${m.id}`}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                    form.id === m.id ? "border-gold bg-gold/5" : "border-border hover:bg-sand"
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-ink truncate">{m.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {CATEGORY_LABELS[m.category] || m.category} · {m.level}
                    </p>
                  </div>
                  <button
                    onClick={() => editMaterial(m.id)}
                    data-testid={`admin-edit-${m.id}`}
                    className="grid place-items-center w-8 h-8 rounded-full hover:bg-white text-emerald"
                    title="Edit"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => remove(m.id)}
                    data-testid={`admin-delete-${m.id}`}
                    className="grid place-items-center w-8 h-8 rounded-full hover:bg-white text-destructive"
                    title="Hapus"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          data-testid="admin-toast"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 bg-emerald text-white rounded-full px-5 py-3 text-sm shadow-lg"
        >
          <CheckCircle2 size={16} className="text-gold" /> {toast}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-ink mb-1.5">{label}</span>
      {children}
    </label>
  );
}
