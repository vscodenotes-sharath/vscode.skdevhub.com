"use client";
import { ChevronDown, PlayCircle } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { resolveGifUrl } from "../utils/resolveGifUrl";
import { GifPlayer } from "./GifPlayer";
export function ShortcutDemo({ gif, description, expanded, onExpandedChange }: {
    gif: string;
    description: string;
    expanded: boolean;
    onExpandedChange: (open: boolean) => void;
}) { const src = resolveGifUrl(gif, process.env.NEXT_PUBLIC_BASE_PATH || ""); const label = expanded ? "Hide demonstration" : "View demonstration"; return <Collapsible open={expanded} onOpenChange={onExpandedChange}><CollapsibleTrigger className="demo-toggle" aria-label={`${label}: ${description}`}><PlayCircle /><span>{label}</span><span className="chev"><ChevronDown /></span></CollapsibleTrigger><CollapsibleContent className="demo-content">{expanded && (src ? <GifPlayer src={src} description={description}/> : <p role="status">Demonstration URL is invalid.</p>)}</CollapsibleContent></Collapsible>; }
