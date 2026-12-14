import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/config/site.config";
import { assetPath } from "@/lib/assets";
import "./globals.css";
import "../styles/dashboard.css";
export const metadata: Metadata = { title: { default: site.title, template: `%s | ${site.name}` }, description: site.description, icons: { icon: assetPath("icons/favicon.svg") } };
export default function RootLayout({ children }: { children: ReactNode }) { return <html lang="en" className="dark"><body>{children}</body></html>; }
