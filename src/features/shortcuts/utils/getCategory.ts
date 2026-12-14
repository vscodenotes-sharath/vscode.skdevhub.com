import { categories } from "../../../content/shortcuts";
export const getCategory = (id: string) => categories.find(c => c.id === id);
export const getCategoryIndex = (id: string) => categories.findIndex(c => c.id === id);
export function getCategoryNeighbors(id: string) { const index = getCategoryIndex(id); return { previous: index > 0 ? categories[index - 1] : undefined, next: index >= 0 ? categories[index + 1] : undefined }; }
