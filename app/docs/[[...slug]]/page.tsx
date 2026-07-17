import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { DocsNav } from "@/components/docs/DocsNav";
import { DocsTree } from "@/components/docs/DocsTree";
import {
  getAllDocs,
  getDefaultDoc,
  getDocBySlug,
  getDocsTree,
  resolveDocLink,
} from "@/lib/docs";
import styles from "./page.module.css";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export function generateStaticParams() {
  return [{ slug: [] }, ...getAllDocs().map((d) => ({ slug: d.slug }))];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doc =
    slug && slug.length > 0 ? getDocBySlug(slug) : getDefaultDoc();
  return {
    title: doc
      ? `${doc.title} — Documentação InkShelf`
      : "Documentação — InkShelf",
  };
}

export default async function DocsPage({ params }: PageProps) {
  const { slug } = await params;
  const doc =
    slug && slug.length > 0 ? getDocBySlug(slug) : (() => {
      const first = getDefaultDoc();
      return first ? getDocBySlug(first.slug) : null;
    })();

  if (!doc) notFound();

  const tree = getDocsTree();
  const activeKey = doc.slug.join("/");

  return (
    <div className={styles.page}>
      <DocsNav tree={tree} activeKey={activeKey} />

      <div className={styles.layout}>
        <aside className={styles.sidebar}>
          <DocsTree nodes={tree} activeKey={activeKey} />
        </aside>

        <article className={styles.content}>
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              a({ href, children }) {
                const target = href
                  ? resolveDocLink(doc.relPath, href)
                  : null;
                if (target) return <Link href={target}>{children}</Link>;
                const external = href ? /^https?:/i.test(href) : false;
                return (
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {children}
                  </a>
                );
              },
              table(props) {
                return (
                  <div className={styles.tableWrap}>
                    <table {...props} />
                  </div>
                );
              },
            }}
          >
            {doc.content}
          </ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
