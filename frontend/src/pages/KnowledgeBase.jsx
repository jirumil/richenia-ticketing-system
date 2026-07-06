import { useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { Search, BookOpen, ShieldCheck, Cpu, Wifi, Code2, FileText, Plus, X, ArrowLeft } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { apiGetArticles, apiCreateArticle } from "../api/client";
import { generateIdempotencyKey } from "../utils/idempotency";

const ICONS_BY_CATEGORY = {
  "Getting Started": { icon: BookOpen, bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-700 dark:text-zinc-300" },
  "Security & Access": { icon: ShieldCheck, bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-700 dark:text-zinc-300" },
  "Hardware Troubleshooting": { icon: Cpu, bg: "bg-amber-50 dark:bg-amber-950", text: "text-amber-700 dark:text-amber-400" },
  "Network Issues": { icon: Wifi, bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-600 dark:text-zinc-400" },
  "Software": { icon: Code2, bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-600 dark:text-zinc-400" },
};

const CATEGORY_OPTIONS = Object.keys(ICONS_BY_CATEGORY);

const ArticleModal = ({ onClose, onSave, saving }) => {
  const [form, setForm] = useState({ title: "", category: CATEGORY_OPTIONS[0], content: "" });
  const [errors, setErrors] = useState({});

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.title.trim() || form.title.trim().length < 5) next.title = "Title must be at least 5 characters.";
    if (!form.content.trim() || form.content.trim().length < 20) next.content = "Content must be at least 20 characters.";
    if (Object.keys(next).length > 0) { setErrors(next); return; }
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/70 backdrop-blur-sm px-4">
      <div className="w-full max-w-lg rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <p className="text-sm font-semibold text-zinc-900 dark:text-white">Add documentation</p>
          <button onClick={onClose} className="rounded-lg p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200">
            <X className="h-4 w-4" strokeWidth={2.2} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Title</label>
            <input type="text" value={form.title} onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. How to clear browser cache"
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all duration-200" />
            {errors.title && <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Category</label>
            <select value={form.category} onChange={(e) => update("category", e.target.value)}
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all duration-200">
              {CATEGORY_OPTIONS.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">Content</label>
            <textarea rows={5} value={form.content} onChange={(e) => update("content", e.target.value)}
              placeholder="Write the full article body here…"
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all duration-200 resize-none" />
            {errors.content && <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">{errors.content}</p>}
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="rounded-lg px-4 py-2.5 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-200">
              Cancel
            </button>
            <button type="submit" disabled={saving}
              className="rounded-lg bg-zinc-900 dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-200 disabled:opacity-50">
              {saving ? "Publishing…" : "Publish article"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const KnowledgeBase = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeArticleId, setActiveArticleId] = useState(null);

  const loadArticles = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiGetArticles();
      setArticles(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load knowledge base articles");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadArticles(); }, [loadArticles]);

  const matchesQuery = (a) =>
    a.title.toLowerCase().includes(query.toLowerCase()) ||
    a.content.toLowerCase().includes(query.toLowerCase());

  const categories = CATEGORY_OPTIONS
    .map((cat) => ({ title: cat, count: articles.filter((a) => a.category === cat).length }))
    .filter((c) => c.count > 0);

  const filteredCategories = categories.filter((c) =>
    articles.some((a) => a.category === c.title && (query === "" || matchesQuery(a)))
  );

  const handleSaveArticle = async (form) => {
    setSaving(true);
    try {
      const res = await apiCreateArticle(form, generateIdempotencyKey());
      setArticles((prev) => [res.data, ...prev]);
      setModalOpen(false);
      toast.success("Documentation published");
    } catch (err) {
      toast.error(err.message || "Failed to publish article");
    } finally {
      setSaving(false);
    }
  };

  const activeArticle = articles.find((a) => a._id === activeArticleId);

  if (loading) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
        <p className="text-zinc-400 dark:text-zinc-500 text-sm">Loading knowledge base…</p>
      </div>
    );
  }

  if (activeArticle) {
    const meta = ICONS_BY_CATEGORY[activeArticle.category] || { icon: FileText, bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-600 dark:text-zinc-400" };
    const Icon = meta.icon;

    return (
      <div>
        <button
          onClick={() => setActiveArticleId(null)}
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white mb-6 transition-colors duration-200"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
          Back to catalog
        </button>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 md:p-8 shadow-sm">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl mb-4 ${meta.bg}`}>
            <Icon className={`h-5 w-5 ${meta.text}`} strokeWidth={2.1} />
          </div>
          <span className="inline-flex items-center rounded px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
            {activeArticle.category}
          </span>
          <h1 className="text-xl md:text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight mt-3">
            {activeArticle.title}
          </h1>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-2">
            Published by {activeArticle.createdBy?.name || "Unknown"}
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mt-5 whitespace-pre-wrap">
            {activeArticle.content}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
            <BookOpen className="h-5 w-5 text-zinc-700 dark:text-zinc-300" strokeWidth={2.2} />
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">Knowledge Base / FAQ</h1>
            <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-0.5">Find answers before opening a ticket</p>
          </div>
        </div>

        {isAdmin && (
          <button onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-200">
            <Plus className="h-4 w-4" strokeWidth={2.2} />
            Add documentation
          </button>
        )}
      </div>

      <div className="relative mb-8 max-w-lg">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500" strokeWidth={2} />
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles and collections…"
          className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 pl-10 pr-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-all duration-200" />
      </div>

      {articles.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
          <BookOpen className="h-8 w-8 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
          <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">No documentation yet</p>
          <p className="text-zinc-400 dark:text-zinc-500 text-xs mt-1">
            {isAdmin ? "Publish the first article using the button above." : "Check back soon."}
          </p>
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
          <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">No articles match "{query}"</p>
          <p className="text-zinc-400 dark:text-zinc-500 text-xs mt-1">Try a different search term.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredCategories.map((cat) => {
            const meta = ICONS_BY_CATEGORY[cat.title] || { icon: FileText, bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-600 dark:text-zinc-400" };
            const Icon = meta.icon;
            const catArticles = articles.filter((a) => a.category === cat.title && (query === "" || matchesQuery(a)));
            if (catArticles.length === 0) return null;

            return (
              <div key={cat.title}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${meta.bg}`}>
                    <Icon className={`h-4 w-4 ${meta.text}`} strokeWidth={2.1} />
                  </div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-white">{cat.title}</p>
                  <span className="text-xs text-zinc-400 dark:text-zinc-500">({catArticles.length})</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {catArticles.map((article) => (
                    <button key={article._id} onClick={() => setActiveArticleId(article._id)}
                      className="text-left rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm hover:shadow-md hover:border-zinc-400 dark:hover:border-zinc-600 hover:-translate-y-0.5 transition-all duration-200">
                      <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 dark:text-zinc-500 mb-2">
                        <FileText className="h-3 w-3" strokeWidth={2} />
                        Article
                      </div>
                      <p className="text-sm font-medium text-zinc-900 dark:text-white leading-snug">{article.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {modalOpen && <ArticleModal onClose={() => setModalOpen(false)} onSave={handleSaveArticle} saving={saving} />}
    </div>
  );
};

export default KnowledgeBase;