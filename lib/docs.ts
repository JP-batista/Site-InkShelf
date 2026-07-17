import fs from "node:fs";
import path from "node:path";

const DOCS_DIR = path.join(process.cwd(), "docs");

/** Pastas de docs que não devem aparecer no site. */
const HIDDEN_DIRS = new Set(["experimental"]);

export interface DocEntry {
  /** Segmentos da rota: /docs/<slug.join("/")> */
  slug: string[];
  /** Caminho absoluto do .md no disco. */
  filePath: string;
  /** Caminho relativo (posix) a partir de docs/ — usado para resolver links entre docs. */
  relPath: string;
  /** Nome de exibição (sem prefixo numérico e sem .md). */
  title: string;
}

export interface DocTreeNode {
  title: string;
  /** Presente somente em arquivos. */
  slug?: string[];
  /** Presente somente em pastas. */
  children?: DocTreeNode[];
}

function stripOrderPrefix(name: string): string {
  return name.replace(/^\d+\s*-\s*/, "");
}

function slugifySegment(name: string): string {
  return stripOrderPrefix(name.replace(/\.md$/i, ""))
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function fileDisplayName(name: string): string {
  return stripOrderPrefix(name.replace(/\.md$/i, ""));
}

function dirDisplayName(name: string): string {
  const spaced = name.replace(/-/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}

function walkDir(
  absDir: string,
  relSegments: string[],
  slugSegments: string[],
  entries: DocEntry[],
): DocTreeNode[] {
  const dirents = fs.readdirSync(absDir, { withFileTypes: true });
  const files = dirents
    .filter((d) => d.isFile() && d.name.toLowerCase().endsWith(".md"))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR", { numeric: true }));
  const dirs = dirents
    .filter((d) => d.isDirectory() && !HIDDEN_DIRS.has(d.name.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));

  const nodes: DocTreeNode[] = [];
  for (const f of files) {
    const entry: DocEntry = {
      slug: [...slugSegments, slugifySegment(f.name)],
      filePath: path.join(absDir, f.name),
      relPath: [...relSegments, f.name].join("/"),
      title: fileDisplayName(f.name),
    };
    entries.push(entry);
    nodes.push({ title: entry.title, slug: entry.slug });
  }
  for (const d of dirs) {
    const children = walkDir(
      path.join(absDir, d.name),
      [...relSegments, d.name],
      [...slugSegments, slugifySegment(d.name)],
      entries,
    );
    if (children.length > 0) {
      nodes.push({ title: dirDisplayName(d.name), children });
    }
  }
  return nodes;
}

interface Manifest {
  tree: DocTreeNode[];
  entries: DocEntry[];
}

let cached: Manifest | null = null;

function getManifest(): Manifest {
  // Em dev, revarre a cada chamada para refletir docs novos sem reiniciar.
  if (cached && process.env.NODE_ENV === "production") return cached;
  const entries: DocEntry[] = [];
  const tree = fs.existsSync(DOCS_DIR) ? walkDir(DOCS_DIR, [], [], entries) : [];
  cached = { tree, entries };
  return cached;
}

export function getDocsTree(): DocTreeNode[] {
  return getManifest().tree;
}

export function getAllDocs(): DocEntry[] {
  return getManifest().entries;
}

export function getDocBySlug(
  slug: string[],
): (DocEntry & { content: string }) | null {
  const key = slug.join("/");
  const entry = getManifest().entries.find((e) => e.slug.join("/") === key);
  if (!entry) return null;
  return { ...entry, content: fs.readFileSync(entry.filePath, "utf8") };
}

/** Primeiro documento da árvore — a "capa" de /docs. */
export function getDefaultDoc(): DocEntry | null {
  return getManifest().entries[0] ?? null;
}

/**
 * Converte um link relativo entre arquivos .md (como escrito nos docs)
 * para a rota /docs correspondente. Retorna null se o link não aponta
 * para um doc conhecido (âncoras, URLs externas, caminhos absolutos).
 */
export function resolveDocLink(
  fromRelPath: string,
  href: string,
): string | null {
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("#") || href.startsWith("/")) {
    return null;
  }
  const [rawPath, hash] = href.split("#");
  if (!rawPath) return null;

  let decoded: string;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return null;
  }

  const fromDir = path.posix.dirname(fromRelPath.split(path.sep).join("/"));
  const resolved = path.posix
    .normalize(path.posix.join(fromDir === "." ? "" : fromDir, decoded))
    .replace(/\/+$/, "");
  const target = resolved.toLowerCase();

  const entries = getManifest().entries;
  const file = entries.find((e) => e.relPath.toLowerCase() === target);
  if (file) {
    return `/docs/${file.slug.join("/")}${hash ? `#${hash}` : ""}`;
  }
  const inDir = entries.find((e) =>
    e.relPath.toLowerCase().startsWith(`${target}/`),
  );
  if (inDir) {
    return `/docs/${inDir.slug.join("/")}`;
  }
  return null;
}
