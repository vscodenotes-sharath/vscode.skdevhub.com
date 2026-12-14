"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DocsProvider, useDocs } from "@/providers/DocsProvider";
import { AppSidebar } from "./AppSidebar";
import { DashboardHeader } from "./DashboardHeader";
import { Hero } from "@/components/common/Hero";
import { Stats } from "@/components/common/Stats";
import { SearchBar } from "@/features/search/components/SearchBar";
import { SearchResults } from "@/features/search/components/SearchResults";
function Dashboard({ children }: {
    children: ReactNode;
}) { const { query } = useDocs(); return <><AppSidebar /><SidebarInset><DashboardHeader /><main className="content"><Hero /><Stats /><SearchBar />{query.trim() ? <SearchResults /> : children}<footer className="footer"><span><b>vscode</b> · Developer reference for macOS</span><span>Simulated GIF demonstrations</span></footer></main></SidebarInset></>; }
export function DocsLayout({ children }: {
    children: ReactNode;
}) { const path = usePathname(); return <SidebarProvider><DocsProvider key={path}><Dashboard>{children}</Dashboard></DocsProvider></SidebarProvider>; }
