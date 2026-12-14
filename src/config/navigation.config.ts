import { categories } from "../content/shortcuts";
import { routes, normalizePath } from "../lib/routes";
import type { NavigationItem } from "../types/navigation.types";
export const categoryNavigation: NavigationItem[] = categories.map(c => ({ href: routes.category(c.id), title: c.title, categoryId: c.id }));
export function navigationFor(path: string): NavigationItem | undefined {
  const current = normalizePath(path);
  if (current === "/") return categoryNavigation[0];
  if (current === normalizePath(routes.introduction)) return { href: routes.introduction, title: "Introduction" };
  if (current === normalizePath(routes.videos)) return { href: routes.videos, title: "Video tutorials" };
  return categoryNavigation.find(item => normalizePath(item.href) === current);
}
