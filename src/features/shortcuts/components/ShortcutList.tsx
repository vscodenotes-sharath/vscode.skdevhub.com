"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { SearchShortcut } from "@/types/shortcut.types";
import { useDocs } from "@/providers/DocsProvider";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ShortcutCard } from "./ShortcutCard";
export function ShortcutList({ items, showCategory = false, eyebrow, title, description }: {
    items: SearchShortcut[];
    showCategory?: boolean;
    eyebrow: string;
    title: string;
    description?: string;
}) { const [opened, setOpened] = useState<Set<string>>(() => new Set()); const { error } = useDocs(); return <><SectionHeading eyebrow={eyebrow} title={title} description={description}>{!!items.length && <><span className="badge">{items.length} shortcuts</span><Button id="expandAll" onClick={() => setOpened(new Set(items.filter(s => s.gif).map(s => s.id)))}><ChevronDown /> Expand all</Button><Button onClick={() => setOpened(new Set())}>Collapse all</Button></>}</SectionHeading><div className="list">{items.map((item, i) => <ShortcutCard key={item.id} item={item} index={i + 1} showCategory={showCategory} expanded={opened.has(item.id)} onExpandedChange={open => setOpened(old => { const next = new Set(old); if (open)
    next.add(item.id);
else
    next.delete(item.id); return next; })}/>)}</div>{error && <p role="alert">{error}</p>}</>; }
