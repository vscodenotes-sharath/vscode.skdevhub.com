"use client";
import { createContext, useContext, useState, type ReactNode, type CSSProperties } from "react";
import { TooltipProvider } from "./tooltip";
function useSidebarState() { const [collapsed, setCollapsed] = useState(false); const [width, setWidth] = useState(272); const [mobileOpen, setMobileOpen] = useState(false); return { collapsed, setCollapsed, width, setWidth, mobileOpen, setMobileOpen }; }
const SidebarContext = createContext<ReturnType<typeof useSidebarState> | null>(null);
export function useSidebar() { const state = useContext(SidebarContext); if (!state)
    throw new Error("SidebarProvider required"); return state; }
export function SidebarProvider({ children }: {
    children: ReactNode;
}) { const state = useSidebarState(); return <SidebarContext.Provider value={state}><TooltipProvider delayDuration={150}><div className={`dashboard ${state.collapsed ? "collapsed" : ""}`} style={{ "--side": `${state.collapsed ? 64 : state.width}px` } as CSSProperties}>{children}</div></TooltipProvider></SidebarContext.Provider>; }
export function Sidebar({ children }: {
    children: ReactNode;
}) { return <aside className="sidebar" id="sidebar" aria-label="Shortcut categories">{children}</aside>; }
export function SidebarInset({ children }: {
    children: ReactNode;
}) { return <div className="shell">{children}</div>; }
