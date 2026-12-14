import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories } from "@/content/shortcuts";
import { getCategory } from "@/features/shortcuts/utils/getCategory";
import { ShortcutCategory } from "@/features/shortcuts/components/ShortcutCategory";
type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return categories.map(c => ({ category: c.id })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> { const category = getCategory((await params).category); return category ? { title: category.title, description: category.description } : { title: "Not found" }; }
export default async function Page({ params }: Props) { const category = getCategory((await params).category); if (!category) notFound(); return <ShortcutCategory category={category}/>; }
