"use client";

import { useState, useEffect } from "react";
import { getVisiblePages, type Ebook, type EbooksResponse, type EbookSort } from "@/lib/ebooks";

const SEARCH_DEBOUNCE_MS = 250;

export default function EbookPage() {
  const [books, setBooks] = useState<Ebook[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [totalBooks, setTotalBooks] = useState(0);
  const [totalAuthors, setTotalAuthors] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchInput, setSearchInput] = useState("");
  const [authorInput, setAuthorInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [debouncedAuthor, setDebouncedAuthor] = useState("");
  const [sortBy, setSortBy] = useState<EbookSort>("title");

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryToken, setRetryToken] = useState(0);

  // Debounce text filters so typing never fires a request per keystroke
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput);
      setDebouncedAuthor(authorInput);
      setCurrentPage(1);
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, authorInput]);

  useEffect(() => {
    const controller = new AbortController();
    const loadPage = async () => {
      setIsFetching(true);
      setError(null);
      try {
        const qs = new URLSearchParams({
          q: debouncedSearch,
          author: debouncedAuthor,
          sort: sortBy,
          page: String(currentPage),
        });
        const response = await fetch(`/api/ebooks?${qs.toString()}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = (await response.json()) as EbooksResponse;
        setBooks(data.items);
        setTotalMatches(data.total);
        setTotalBooks(data.totalBooks);
        setTotalAuthors(data.totalAuthors);
        setTotalPages(data.totalPages);
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Error loading ebooks:", err);
        setError("Der E-Book-Katalog konnte nicht geladen werden. Bitte erneut versuchen.");
      } finally {
        if (!controller.signal.aborted) {
          setIsInitialLoading(false);
          setIsFetching(false);
        }
      }
    };

    loadPage();
    return () => controller.abort();
  }, [debouncedSearch, debouncedAuthor, sortBy, currentPage, retryToken]);

  const visiblePages = getVisiblePages(currentPage, totalPages);

  if (isInitialLoading) {
    return (
      <div className="min-h-screen bg-[var(--bg-color)] text-slate-200 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">📚</div>
          <p className="text-xl">Lade E-Book Katalog...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-slate-200">
      {/* Header */}
      <section className="container" style={{ paddingTop: "8rem", paddingBottom: "2rem" }}>
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-5xl">📚</span>
          </div>
          <h1 style={{ fontSize: "3rem", marginBottom: "1.5rem", fontWeight: 800 }}>
            E-Book <span className="gradient-text">Katalog</span>
          </h1>
          <p style={{ fontSize: "1.25rem", color: "var(--text-secondary)", maxWidth: "700px", margin: "0 auto" }}>
            Tausende von Büchern verschiedener Autoren – immer verfügbar
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-2 gap-6 max-w-2xl mx-auto mb-12">
          <div className="glass p-6 rounded-xl text-center">
            <div style={{ fontSize: "2.5rem", fontWeight: 700, color: "var(--accent-teal)" }}>
              {totalAuthors.toLocaleString("de-AT")}
            </div>
            <div className="text-sm text-slate-400 font-semibold">Autoren</div>
          </div>
          <div className="glass p-6 rounded-xl text-center">
            <div style={{ fontSize: "2.5rem", fontWeight: 700, color: "var(--accent-teal)" }}>
              {totalBooks.toLocaleString("de-AT")}
            </div>
            <div className="text-sm text-slate-400 font-semibold">Bücher</div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="glass p-6 rounded-xl max-w-4xl mx-auto mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search Input */}
            <div className="md:col-span-2">
              <label htmlFor="ebook-search" className="block text-xs uppercase tracking-wider text-slate-400 mb-2">
                Suche
              </label>
              <input
                id="ebook-search"
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Titel oder Autor..."
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            {/* Author Text Filter (replaces 36k-option <select>) */}
            <div>
              <label htmlFor="ebook-author" className="block text-xs uppercase tracking-wider text-slate-400 mb-2">
                Autor
              </label>
              <input
                id="ebook-author"
                type="text"
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                placeholder="Autor filtern..."
                className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:border-[var(--accent-teal)]"
              />
            </div>

            {/* Sort & Reset */}
            <div className="flex gap-2">
              <div className="flex-1">
                <label htmlFor="ebook-sort" className="block text-xs uppercase tracking-wider text-slate-400 mb-2">
                  Sortieren
                </label>
                <select
                  id="ebook-sort"
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value as EbookSort);
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:border-[var(--accent-teal)]"
                >
                  <option value="title" className="bg-slate-900 text-white">Titel</option>
                  <option value="author" className="bg-slate-900 text-white">Autor</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setAuthorInput("");
                    setDebouncedSearch("");
                    setDebouncedAuthor("");
                    setSortBy("title");
                    setCurrentPage(1);
                  }}
                  className="px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all text-xs"
                  title="Filter zurücksetzen"
                  aria-label="Filter zurücksetzen"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results count */}
        {!error && (
          <div className="text-center mb-6 text-slate-400">
            Zeige {totalMatches.toLocaleString("de-AT")} von {totalBooks.toLocaleString("de-AT")} Büchern
            {isFetching ? " …" : ""}
          </div>
        )}
      </section>

      {/* Books Grid */}
      <section className="container pb-20">
        {error ? (
          <div
            role="alert"
            className="glass p-10 rounded-xl text-center max-w-xl mx-auto border border-red-400/40"
          >
            <p className="text-lg text-red-300 mb-4">{error}</p>
            <button
              type="button"
              onClick={() => setRetryToken((t) => t + 1)}
              className="px-5 py-2 rounded-lg bg-[var(--accent-teal)] text-[var(--bg-color)] font-bold hover:opacity-90 transition-all"
            >
              Erneut versuchen
            </button>
          </div>
        ) : books.length === 0 ? (
          <div className="glass p-12 rounded-xl text-center">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl text-slate-400">Keine Ergebnisse gefunden</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {books.map((book) => (
                <div
                  key={book.id}
                  className="glass p-6 rounded-xl transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--accent-teal)]/20"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">📖</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold text-white mb-2 truncate" title={book.title}>
                        {book.title}
                      </h3>
                      <p className="text-sm text-[var(--accent-teal)] font-semibold mb-2">
                        {book.author}
                      </p>
                      <p className="text-xs text-slate-500 font-mono">
                        ID: {book.id}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg glass disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-all"
                  aria-label="Vorherige Seite"
                >
                  ←
                </button>

                {visiblePages.map((token, idx) =>
                  token === "..." ? (
                    <span key={`ellipsis-${idx}`} className="px-2 text-slate-400">
                      ...
                    </span>
                  ) : (
                    <button
                      key={token}
                      type="button"
                      onClick={() => setCurrentPage(token)}
                      aria-current={currentPage === token ? "page" : undefined}
                      className={`px-4 py-2 rounded-lg transition-all ${
                        currentPage === token
                          ? "bg-[var(--accent-teal)] text-[var(--bg-color)] font-bold"
                          : "glass hover:bg-white/20"
                      }`}
                    >
                      {token}
                    </button>
                  )
                )}

                <button
                  type="button"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg glass disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-all"
                  aria-label="Nächste Seite"
                >
                  →
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}
