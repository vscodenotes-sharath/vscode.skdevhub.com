export type Shortcut = { keys: string[]; description: string; note?: string; gif?: string };
export type Category = { id: string; title: string; description: string; shortcuts: Shortcut[] };

export type SearchShortcut = Shortcut & { category: string; categoryId: string; id: string };
