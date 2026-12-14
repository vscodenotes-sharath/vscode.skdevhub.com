"use client";
import { useDocs } from "@/providers/DocsProvider";
import { ShortcutList } from "@/features/shortcuts/components/ShortcutList";
export function SearchResults() { const { query, results } = useDocs(); return <section aria-label="Search results"><ShortcutList key={query} items={results} showCategory eyebrow="GLOBAL SEARCH" title={`Results for “${query}”`} description={`${results.length} matching shortcuts`}/>{!results.length && <div className="empty"><h3>No shortcuts found</h3><p>Try another action or key combination.</p></div>}</section>; }
