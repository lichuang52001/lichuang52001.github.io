export function toList(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) return value.map((v) => String(v)).filter(Boolean);
  return [String(value)];
}

export function parseDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (typeof value === "string" || typeof value === "number") {
    const dt = new Date(value);
    if (!Number.isNaN(dt.getTime())) return dt;
  }
  return new Date(0);
}

export function isoDate(value: unknown): string {
  const dt = parseDate(value);
  const year = dt.getFullYear();
  const month = String(dt.getMonth() + 1).padStart(2, "0");
  const day = String(dt.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function formatDate(value: unknown): string {
  return isoDate(value).replace(/-/g, ".");
}

export function excerptFromBody(body: string, max = 180): string {
  const clean = body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\[\^[^\]]+\]:.*$/gm, " ")
    .replace(/\[\^[^\]]*\]/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return clean.length > max ? `${clean.slice(0, max).trim()}...` : clean;
}

export function cleanMarkdown(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^\s*\[\^[^\]]+\]:.*$/gm, " ")
    .replace(/\[\^[^\]]*\]/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function wordCount(body: string): number {
  const text = cleanMarkdown(body || "");
  const cjk = (text.match(/[㐀-鿿぀-ヿ가-힯]/g) || []).length;
  const latin = (
    text.replace(/[㐀-鿿぀-ヿ가-힯]/g, " ").match(/[A-Za-z0-9]+(?:['’.–-][A-Za-z0-9]+)*/g) || []
  ).length;
  return cjk + latin;
}

export function readingMinutes(body: string): number {
  return Math.max(1, Math.round(wordCount(body) / 220));
}

export function sortPosts<T extends { date: unknown }>(posts: T[]): T[] {
  return [...posts].sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime());
}
