import type { Category } from "../../types/shortcut.types";

export const basicEditing: Category = {
    id: "basic-editing", title: "Basic Text Editing",
    description: "The everyday editing actions: copy, cut, paste, save, comment, and undo.",
    shortcuts: [
      { keys: ["⌘", "C"], description: "Copy selected text", note: "Copies the current line if no text is selected.", gif: "/gifs/basic-editing/copy.gif" },
      { keys: ["⌘", "X"], description: "Cut selected text", note: "Cuts the current line if no text is selected.", gif: "/gifs/basic-editing/cut.gif" },
      { keys: ["⌘", "V"], description: "Paste copied text or line", gif: "/gifs/basic-editing/paste.gif" },
      { keys: ["⌘", "S"], description: "Save current file", gif: "/gifs/basic-editing/save.gif" },
      { keys: ["⌘", "/"], description: "Comment out selected lines", note: "Comments the current line if no text is selected.", gif: "/gifs/basic-editing/comment.gif" },
      { keys: ["⌘", "Z"], description: "Undo latest change", gif: "/gifs/basic-editing/undo.gif" },
      { keys: ["⌘", "⇧", "Z"], description: "Redo latest undo action", gif: "/gifs/basic-editing/redo.gif" }
    ]
  };
