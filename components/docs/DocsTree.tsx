"use client";

import Link from "next/link";
import type { DocTreeNode } from "@/lib/docs";
import styles from "./DocsTree.module.css";

interface DocsTreeProps {
  nodes: DocTreeNode[];
  activeKey: string;
  depth?: number;
  /** Chamado ao clicar num link (usado pelo drawer mobile para se fechar). */
  onLinkClick?: () => void;
}

export function DocsTree({
  nodes,
  activeKey,
  depth = 0,
  onLinkClick,
}: DocsTreeProps) {
  return (
    <ul className={styles.treeList} data-depth={depth}>
      {nodes.map((node) =>
        node.slug ? (
          <li key={node.slug.join("/")}>
            <Link
              href={`/docs/${node.slug.join("/")}`}
              onClick={onLinkClick}
              className={`${styles.treeLink} ${
                node.slug.join("/") === activeKey ? styles.treeLinkActive : ""
              }`}
            >
              {node.title}
            </Link>
          </li>
        ) : (
          <li key={`dir-${node.title}`}>
            <div className={styles.treeGroup}>{node.title}</div>
            {node.children && (
              <DocsTree
                nodes={node.children}
                activeKey={activeKey}
                depth={depth + 1}
                onLinkClick={onLinkClick}
              />
            )}
          </li>
        ),
      )}
    </ul>
  );
}
