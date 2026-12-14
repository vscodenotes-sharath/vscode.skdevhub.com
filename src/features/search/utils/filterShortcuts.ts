import { categories } from "../../../content/shortcuts";
import type { Category, SearchShortcut } from "../../../types/shortcut.types";
import { shortcutText } from "../../shortcuts/utils/formatKeys";
export function categoryShortcuts(category: Category): SearchShortcut[] {
    return category.shortcuts.map((shortcut, i) => ({ ...shortcut, category: category.title, categoryId: category.id, id: `${category.id}-${i}` }));
}
export const allShortcuts = categories.flatMap(categoryShortcuts);
export function filterShortcuts(query: string) {
    const normalize = (value: string) => value.toLowerCase().replace(/\b(?:command|cmd)\b/g, "⌘").replace(/\b(?:control|ctrl)\b/g, "⌃").replace(/\bshift\b/g, "⇧").replace(/\b(?:option|alt)\b/g, "⌥");
    const terms = normalize(query.trim()).split(/\s+/).filter(Boolean);
    return terms.length ? allShortcuts.filter(item => {
        const haystack = normalize([item.description, item.category, shortcutText(item.keys), item.note ?? ""].join(" "));
        return terms.every(term => haystack.includes(term));
    }) : allShortcuts;
}
