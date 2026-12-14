"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, PanelTop, PanelLeft, Pencil, FileCode, MousePointer2, Bug, SearchCode, Replace, Video, Keyboard } from "lucide-react";
import { categories, shortcutCount } from "@/content/shortcuts";
import { routes, normalizePath } from "@/lib/routes";
import { navigationFor } from "@/config/navigation.config";
import { useSidebar } from "@/components/ui/sidebar";
import { useDocs } from "@/providers/DocsProvider";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
const icons = [PanelTop, PanelLeft, Pencil, FileCode, MousePointer2, Bug, SearchCode, Replace];
export function SidebarNav({ mobile = false }: {
    mobile?: boolean;
}) {
    const current = navigationFor(usePathname());
    const { collapsed, setMobileOpen } = useSidebar();
    const { setQuery } = useDocs();
    function item(href: string, title: string, Icon: typeof BookOpen, count?: number) { const active = normalizePath(current?.href || "") === normalizePath(href); const link = <Link href={href} className={`navitem ${active ? "active" : ""}`} aria-current={active ? "page" : undefined} aria-label={title} onClick={() => { setQuery(""); setMobileOpen(false); }}><Icon /><span className="navtitle">{title}</span>{count !== undefined && <span className="count">{count}</span>}</Link>; return <div key={href}>{collapsed && !mobile ? <Tooltip><TooltipTrigger asChild>{link}</TooltipTrigger><TooltipContent>{title}</TooltipContent></Tooltip> : link}</div>; }
    return <><nav className="nav" aria-label="Documentation"><div className="navlabel">Learn</div>{item(routes.introduction, "Introduction", BookOpen)}<div className="navlabel">Keyboard shortcuts</div>{categories.map((c, i) => item(routes.category(c.id), c.title, icons[i] || Keyboard, c.shortcuts.length))}<div className="navlabel">Watch &amp; learn</div>{item(routes.videos, "Video tutorials", Video)}</nav><div className="side-foot"><Keyboard /><div><b>macOS keyboard</b><p className="muted tiny">{shortcutCount} shortcuts · {categories.length} categories</p></div></div></>;
}
