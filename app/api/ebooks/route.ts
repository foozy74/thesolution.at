import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { buildEbookIndex, queryEbooks, type Ebook, type EbookIndex } from "@/lib/ebooks";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// shortcut: single-process in-memory index (~40 MB RAM for 129k rows); move to SQLite/Postgres if catalog grows past ~500k rows or runs across many tiny workers
let cachedIndex: EbookIndex | null = null;

function getEbookIndex(): EbookIndex {
  if (cachedIndex) return cachedIndex;
  const filePath = path.join(process.cwd(), "public", "ebooks-data.json");
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as Ebook[];
  cachedIndex = buildEbookIndex(raw);
  return cachedIndex;
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q") ?? "";
    const author = searchParams.get("author") ?? "";
    const sort = searchParams.get("sort") ?? "title";
    const page = Number.parseInt(searchParams.get("page") ?? "1", 10);

    const payload = queryEbooks(getEbookIndex(), {
      q,
      author,
      sort,
      page: Number.isNaN(page) ? 1 : page,
    });

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
      },
    });
  } catch (error) {
    console.error("Failed to serve /api/ebooks:", error);
    return NextResponse.json(
      { error: "E-Book Katalog konnte serverseitig nicht geladen werden." },
      { status: 500 }
    );
  }
}
