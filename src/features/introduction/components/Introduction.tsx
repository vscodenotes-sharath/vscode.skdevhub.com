import Link from "next/link";
import { Search, Copy, Video, Keyboard } from "lucide-react";
import { guide } from "@/content/introduction/guide";
import { categories } from "@/content/shortcuts";
import { routes } from "@/lib/routes";
import { SectionHeading } from "@/components/common/SectionHeading";
const icons = { search: Search, copy: Copy, youtube: Video };
export function Introduction() { return <section><SectionHeading eyebrow="GET STARTED" title={guide.title} description={guide.description}/><div className="tiles">{guide.features.map(f => { const Icon = icons[f.icon as keyof typeof icons] || Keyboard; return <div className="tile" key={f.title}><Icon /><h3>{f.title}</h3><p>{f.description}</p></div>; })}</div><div className="callout"><b>{guide.callout.title}</b><p>{guide.callout.description}</p></div><h2 style={{ margin: "18px 0 12px" }}>Browse categories</h2><div className="tiles">{categories.map(c => <Link className="tile" key={c.id} href={routes.category(c.id)}><Keyboard /><h3>{c.title}</h3><p>{c.shortcuts.length} shortcuts · {c.description}</p></Link>)}</div></section>; }
