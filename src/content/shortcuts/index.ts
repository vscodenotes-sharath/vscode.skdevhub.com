import { editorTabs } from "./editor-tabs";
import { panels } from "./panels";
import { basicEditing } from "./basic-editing";
import { advancedEditing } from "./advanced-editing";
import { multiCursor } from "./multi-cursor";
import { debugging } from "./debugging";
import { symbols } from "./symbols";
import { findReplace } from "./find-replace";
import type { Category } from "../../types/shortcut.types";

// Register new categories here in sidebar order.
export const categories: Category[] = [editorTabs, panels, basicEditing, advancedEditing, multiCursor, debugging, symbols, findReplace];
export const shortcutCount = categories.reduce((sum, category) => sum + category.shortcuts.length, 0);
