"use client";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useDocs } from "@/providers/DocsProvider";
import type { SearchShortcut } from "@/types/shortcut.types";
export function CopyButton({ item }: {
    item: SearchShortcut;
}) { const { copy, copied } = useDocs(); const success = copied === item.id; return <Button className="copy" aria-label={`Copy ${item.description}`} onClick={() => copy(item.keys, item.id)}>{success ? <Check /> : <Copy />}<span aria-live="polite">{success ? "Copied" : "Copy"}</span></Button>; }
