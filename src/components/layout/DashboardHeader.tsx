"use client";
import { PanelLeft, Menu, X, Search, ExternalLink, ChevronRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useDocs } from "@/providers/DocsProvider";
import { navigationFor } from "@/config/navigation.config";
import { site } from "@/config/site.config";
import { Brand } from "./Brand";
import { SidebarNav } from "./SidebarNav";
import { useEffect } from "react";
export function DashboardHeader() {
    const { collapsed, setCollapsed, mobileOpen, setMobileOpen } = useSidebar();
    const { query } = useDocs();
    const title = navigationFor(usePathname())?.title || "Docs";
    useEffect(() => { const media = window.matchMedia("(min-width:1024px)"); const close = () => { if (media.matches)
        setMobileOpen(false); }; media.addEventListener("change", close); return () => media.removeEventListener("change", close); }, [setMobileOpen]);
    return <header className="topbar"><div className="top-left"><Button variant="icon" className="desktop-trigger" aria-label="Toggle sidebar" aria-controls="sidebar" aria-expanded={!collapsed} onClick={() => setCollapsed(v => !v)}><PanelLeft /></Button><Sheet open={mobileOpen} onOpenChange={setMobileOpen}><SheetTrigger asChild><Button variant="icon" className="mobile-trigger" aria-label="Open navigation"><Menu /></Button></SheetTrigger><SheetContent><SheetTitle className="sr-only">Navigation</SheetTitle><SheetDescription className="sr-only">Browse vscode categories.</SheetDescription><div className="side-brand"><div className="flex items-center justify-between"><Brand /><SheetClose asChild><Button variant="icon" aria-label="Close navigation"><X /></Button></SheetClose></div></div><SidebarNav mobile/></SheetContent></Sheet><div className="mobile-brand"><Brand mobile/></div><div className="crumb"><span>Docs</span><ChevronRight /><b>{query.trim() ? "Search results" : title}</b></div></div><div className="top-right"><span className="badge"><span className="dot"/> macOS</span><a className="reference" href={site.referenceUrl} target="_blank" rel="noreferrer">VS Code reference <ExternalLink /></a><button className="top-search" aria-label="Focus search" onClick={() => { const input = document.getElementById("global-search"); input?.scrollIntoView({ block: "center" }); input?.focus(); }}><Search /><span>Search shortcuts</span><kbd>⌘ K</kbd></button></div></header>;
}
