"use client";
import { useRef } from "react";
import { Search } from "lucide-react";
import { useDocs } from "@/providers/DocsProvider";
import { useSearchShortcut } from "../hooks/useSearchShortcut";
export function SearchBar() { const { query, setQuery } = useDocs(); const ref = useRef<HTMLInputElement>(null); useSearchShortcut(ref); return <div className="search"><Search /><input id="global-search" ref={ref} value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Escape")
    setQuery(""); }} placeholder="Search shortcuts, actions, or categories…" aria-label="Search shortcuts" autoComplete="off"/>{query && <button className="clear" aria-label="Clear search" onClick={() => { setQuery(""); ref.current?.focus(); }}>×</button>}<kbd>⌘ K</kbd></div>; }
