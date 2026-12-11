import assert from "node:assert/strict";
import test from "node:test";
import { buildEbookIndex, getVisiblePages, queryEbooks } from "./ebooks.ts";

test("getVisiblePages preserves page 1 and totalPages on all edge pages", () => {
  assert.deepEqual(getVisiblePages(1, 0), []);
  assert.deepEqual(getVisiblePages(1, 1), [1]);
  assert.deepEqual(getVisiblePages(3, 5), [1, 2, 3, 4, 5]);
  // Previously page 1 vanished into "..." when currentPage === 3
  assert.deepEqual(getVisiblePages(3, 6467), [1, 2, 3, 4, "...", 6467]);
  assert.deepEqual(getVisiblePages(4, 6467), [1, "...", 3, 4, 5, "...", 6467]);
  // Previously last page vanished into "..." when currentPage === totalPages - 2
  assert.deepEqual(getVisiblePages(6465, 6467), [1, "...", 6464, 6465, 6466, 6467]);
  assert.deepEqual(getVisiblePages(9999, 10), [1, "...", 9, 10]);
});

test("queryEbooks filters, sorts, paginates and clamps out-of-range pages", () => {
  const index = buildEbookIndex([
    { id: "3", title: "Zebra", author: "Berta" },
    { id: "1", title: "Apfel", author: "Caesar" },
    { id: "2", title: "Ärger", author: "Anna" },
  ]);

  assert.equal(index.totalBooks, 3);
  assert.equal(index.totalAuthors, 3);

  const byTitle = queryEbooks(index, { sort: "title", page: 1 });
  assert.deepEqual(
    byTitle.items.map((b) => b.id),
    ["1", "2", "3"]
  );

  const byAuthor = queryEbooks(index, { sort: "author", page: 1 });
  assert.deepEqual(
    byAuthor.items.map((b) => b.author),
    ["Anna", "Berta", "Caesar"]
  );

  const filtered = queryEbooks(index, { q: "ärger", author: "ann", page: 99 });
  assert.equal(filtered.total, 1);
  assert.equal(filtered.page, 1);
  assert.equal(filtered.items[0].id, "2");

  const empty = queryEbooks(index, { q: "does-not-exist" });
  assert.equal(empty.total, 0);
  assert.equal(empty.totalPages, 0);
  assert.deepEqual(empty.items, []);
});
