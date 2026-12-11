export interface Ebook {
  author: string;
  title: string;
  id: string;
}

export type EbookSort = "title" | "author";

export interface EbooksResponse {
  items: Ebook[];
  total: number;
  totalBooks: number;
  totalAuthors: number;
  page: number;
  totalPages: number;
}

export interface IndexedEbook extends Ebook {
  titleLower: string;
  authorLower: string;
}

export interface EbookIndex {
  byTitle: IndexedEbook[];
  byAuthor: IndexedEbook[];
  totalBooks: number;
  totalAuthors: number;
}

export const ITEMS_PER_PAGE = 20;

export function buildEbookIndex(raw: Ebook[]): EbookIndex {
  const collator = new Intl.Collator("de", { sensitivity: "base" });
  const indexed: IndexedEbook[] = raw.map((b) => ({
    id: b.id,
    title: b.title,
    author: b.author,
    titleLower: b.title.toLowerCase(),
    authorLower: b.author.toLowerCase(),
  }));

  const authorSet = new Set<string>();
  for (const item of indexed) {
    authorSet.add(item.author);
  }

  const byTitle = [...indexed].sort((a, b) => collator.compare(a.title, b.title));
  const byAuthor = [...indexed].sort((a, b) => collator.compare(a.author, b.author));

  return {
    byTitle,
    byAuthor,
    totalBooks: indexed.length,
    totalAuthors: authorSet.size,
  };
}

export function queryEbooks(
  index: EbookIndex,
  params: { q?: string; author?: string; sort?: string; page?: number }
): EbooksResponse {
  const q = (params.q ?? "").trim().slice(0, 120).toLowerCase();
  const author = (params.author ?? "").trim().slice(0, 120).toLowerCase();
  const sort: EbookSort = params.sort === "author" ? "author" : "title";

  const source = sort === "author" ? index.byAuthor : index.byTitle;

  let matches: IndexedEbook[];
  if (!q && !author) {
    matches = source;
  } else {
    matches = source.filter((b) => {
      if (author && !b.authorLower.includes(author)) return false;
      if (q && !b.titleLower.includes(q) && !b.authorLower.includes(q)) return false;
      return true;
    });
  }

  const total = matches.length;
  const totalPages = Math.max(1, Math.ceil(total / ITEMS_PER_PAGE));
  const rawPage = Number.isFinite(params.page) ? Math.floor(params.page!) : 1;
  const page = Math.min(Math.max(1, rawPage), totalPages);
  const start = (page - 1) * ITEMS_PER_PAGE;

  const items: Ebook[] = matches.slice(start, start + ITEMS_PER_PAGE).map(({ id, title, author: a }) => ({
    id,
    title,
    author: a,
  }));

  return {
    items,
    total,
    totalBooks: index.totalBooks,
    totalAuthors: index.totalAuthors,
    page,
    totalPages: total === 0 ? 0 : totalPages,
  };
}

/**
 * Returns only the visible page tokens (at most 7 entries) without iterating 1..totalPages.
 * Always preserves page 1 and totalPages, inserting "..." only where a real gap (> 1) exists.
 */
export function getVisiblePages(currentPage: number, totalPages: number): Array<number | "..."> {
  if (totalPages <= 1) return totalPages === 1 ? [1] : [];

  const clamped = Math.min(Math.max(1, currentPage), totalPages);
  const nums = new Set<number>([1, totalPages]);
  for (let p = clamped - 1; p <= clamped + 1; p++) {
    if (p >= 1 && p <= totalPages) nums.add(p);
  }

  const sorted = [...nums].sort((a, b) => a - b);
  const result: Array<number | "..."> = [];
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      result.push("...");
    }
    result.push(sorted[i]);
  }
  return result;
}
