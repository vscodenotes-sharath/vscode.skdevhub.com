"use client";
import { createContext, useContext, type ReactNode } from "react";
import { useSearch } from "@/features/search/hooks/useSearch";
import { useClipboard } from "@/features/shortcuts/hooks/useClipboard";
function useDocsState() { return { ...useSearch(), ...useClipboard() }; }
const DocsContext = createContext<ReturnType<typeof useDocsState> | null>(null);
export function DocsProvider({ children }: {
    children: ReactNode;
}) { const state = useDocsState(); return <DocsContext.Provider value={state}>{children}</DocsContext.Provider>; }
export function useDocs() { const value = useContext(DocsContext); if (!value)
    throw new Error("DocsProvider missing"); return value; }
