import type { ReactNode } from "react";
export function SectionHeading({ eyebrow, title, description, children }: {
    eyebrow: string;
    title: string;
    description?: string;
    children?: ReactNode;
}) { return <div className="sectionhead"><div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2>{description && <p>{description}</p>}</div>{children && <div className="sectionactions">{children}</div>}</div>; }
