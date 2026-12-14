"use client";
import type { SearchShortcut } from "@/types/shortcut.types";
import { Card } from "@/components/ui/card";
import { CopyButton } from "./CopyButton";
import { KeyGroup } from "./KeyGroup";
import { ShortcutDemo } from "./ShortcutDemo";
export function ShortcutCard({ item, index, showCategory, expanded, onExpandedChange }: {
    item: SearchShortcut;
    index: number;
    showCategory: boolean;
    expanded: boolean;
    onExpandedChange: (open: boolean) => void;
}) { return <Card><div className="card-top"><div className="card-info"><span className="num">{String(index).padStart(2, "0")}</span><div><div className="card-title">{item.description}</div>{showCategory && <span className="tag">{item.category}</span>}{item.note && <p className="note">{item.note}</p>}</div></div><div className="actions"><KeyGroup keys={item.keys}/><CopyButton item={item}/></div></div>{item.gif && <ShortcutDemo gif={item.gif} description={item.description} expanded={expanded} onExpandedChange={onExpandedChange}/>}</Card>; }
