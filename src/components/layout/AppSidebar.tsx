"use client";
import { Sidebar, useSidebar } from "@/components/ui/sidebar";
import { Brand } from "./Brand";
import { SidebarNav } from "./SidebarNav";
export function AppSidebar() { const { width, setWidth } = useSidebar(); const clamp = (n: number) => Math.max(220, Math.min(380, n)); return <Sidebar><div className="side-brand"><Brand /></div><SidebarNav /><div className="resize" role="separator" aria-label="Resize sidebar" aria-orientation="vertical" aria-valuemin={220} aria-valuemax={380} aria-valuenow={width} tabIndex={0} onPointerDown={e => e.currentTarget.setPointerCapture(e.pointerId)} onPointerMove={e => { if (e.currentTarget.hasPointerCapture(e.pointerId))
    setWidth(clamp(e.clientX)); }} onKeyDown={e => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    setWidth(n => clamp(n + (e.key === "ArrowLeft" ? -10 : 10)));
} }}/></Sidebar>; }
