import type { Category } from "@/types/shortcut.types";
import { categoryShortcuts } from "@/features/search/utils/filterShortcuts";
import { getCategoryIndex } from "../utils/getCategory";
import { ShortcutList } from "./ShortcutList";
import { CategoryPagination } from "./CategoryPagination";
export function ShortcutCategory({ category }: {
    category: Category;
}) { return <section><ShortcutList key={category.id} eyebrow={`CATEGORY ${String(getCategoryIndex(category.id) + 1).padStart(2, "0")}`} title={category.title} description={category.description} items={categoryShortcuts(category)}/><CategoryPagination id={category.id}/></section>; }
