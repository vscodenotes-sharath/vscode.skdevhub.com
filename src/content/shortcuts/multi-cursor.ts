import type { Category } from "../../types/shortcut.types";

export const multiCursor: Category = {
    id: "multi-cursor", title: "Multi-Cursor & Selection",
    description: "Place multiple cursors and expand, shrink, or box-select text.",
    shortcuts: [
      { keys: ["⌥", "Left / Right"], description: "Move cursor to the start or end of the current word", gif: "/gifs/multi-cursor/move-word.gif" },
      { keys: ["⌥", "⇧", "Left / Right"], description: "Move to the start or end of the current word and select text", gif: "/gifs/multi-cursor/select-word.gif" },
      { keys: ["⇧", "Left / Right"], description: "Move cursor one character and select text", gif: "/gifs/multi-cursor/select-character.gif" },
      { keys: ["⌥", "Click"], description: "Add cursor", gif: "/gifs/multi-cursor/add-cursor.gif" },
      { keys: ["⌘", "U"], description: "Undo last cursor action", gif: "/gifs/multi-cursor/undo-cursor.gif" },
      { keys: ["⌘", "⌥", "Up / Down"], description: "Add cursor above or below current selection", gif: "/gifs/multi-cursor/add-cursor-vertical.gif" },
      { keys: ["⌃", "⇧", "Left / Right"], description: "Shrink or expand current selection", note: "Useful for selecting content inside brackets, objects, arrays, or functions.", gif: "/gifs/multi-cursor/expand-shrink-selection.gif" },
      { keys: ["⇧", "⌥", "Click / Drag"], description: "Box selection", gif: "/gifs/multi-cursor/box-selection-drag.gif" },
      { keys: ["⌘", "⇧", "⌥", "Arrow Keys"], description: "Box selection across rows and columns", gif: "/gifs/multi-cursor/box-selection-arrows.gif" }
    ]
  };
