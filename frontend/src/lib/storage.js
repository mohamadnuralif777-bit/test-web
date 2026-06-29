const BOOKMARKS = "qh_bookmarks";
const PROGRESS = "qh_progress";
const SESSION = "qh_session";

const emit = () => window.dispatchEvent(new Event("qh-storage"));

export const getSessionId = () => {
  let s = localStorage.getItem(SESSION);
  if (!s) {
    s =
      (crypto.randomUUID && crypto.randomUUID()) ||
      `s-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    localStorage.setItem(SESSION, s);
  }
  return s;
};

export const getBookmarks = () =>
  JSON.parse(localStorage.getItem(BOOKMARKS) || "[]");
export const isBookmarked = (id) => getBookmarks().includes(id);
export const toggleBookmark = (id) => {
  const b = getBookmarks();
  const next = b.includes(id) ? b.filter((x) => x !== id) : [...b, id];
  localStorage.setItem(BOOKMARKS, JSON.stringify(next));
  emit();
  return next.includes(id);
};

export const getCompleted = () =>
  JSON.parse(localStorage.getItem(PROGRESS) || "[]");
export const isCompleted = (id) => getCompleted().includes(id);
export const toggleCompleted = (id) => {
  const c = getCompleted();
  const next = c.includes(id) ? c.filter((x) => x !== id) : [...c, id];
  localStorage.setItem(PROGRESS, JSON.stringify(next));
  emit();
  return next.includes(id);
};
