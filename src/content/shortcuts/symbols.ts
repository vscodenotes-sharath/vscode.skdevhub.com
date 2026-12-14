import type { Category } from "../../types/shortcut.types";

export const symbols: Category = {
    id: "symbols", title: "Symbol Search & Replace",
    description: "Navigate symbols, rename identifiers, and find where code is referenced.",
    shortcuts: [
      { keys: ["F2"], description: "Rename symbol", note: "Renames all instances of a variable across the project.", gif: "/gifs/symbols/rename-symbol.gif" },
      { keys: ["⌘", "⇧", "O"], description: "Search for and go to symbol in current file", gif: "/gifs/symbols/file-symbol.gif" },
      { keys: ["⌘", "T"], description: "Search for and go to symbol across the project", gif: "/gifs/symbols/project-symbol.gif" },
      { keys: ["F12"], description: "Go to definition of symbol", gif: "/gifs/symbols/go-to-definition.gif" },
      { keys: ["⌘", "Click"], description: "Go to definition of symbol", gif: "/gifs/symbols/go-to-definition-click.gif" },
      { keys: ["⌥", "F12"], description: "Peek definition of symbol", gif: "/gifs/symbols/peek-definition.gif" },
      { keys: ["⇧", "F12"], description: "Go to references of symbol", note: "If there is more than one reference, they open in a peek window.", gif: "/gifs/symbols/go-to-references.gif" },
      { keys: ["⇧", "⌥", "F12"], description: "Find all references", note: "Shows references in the primary sidebar.", gif: "/gifs/symbols/find-all-references.gif" }
    ]
  };
