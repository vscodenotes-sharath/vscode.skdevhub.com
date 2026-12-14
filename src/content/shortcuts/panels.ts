import type { Category } from "../../types/shortcut.types";

export const panels: Category = {
    id: "panels", title: "VS Code Panel Management",
    description: "Control the terminal, sidebar, Explorer, Problems, Output, and settings.",
    shortcuts: [
      { keys: ["⌃", "`"], description: "Expand or collapse the terminal panel", note: "Opens a new terminal if none are open.", gif: "/gifs/panels/toggle-terminal.gif" },
      { keys: ["⌃", "⇧", "`"], description: "Open a new terminal", gif: "/gifs/panels/new-terminal.gif" },
      { keys: ["⌘", "B"], description: "Expand or collapse the primary sidebar", gif: "/gifs/panels/toggle-sidebar.gif" },
      { keys: ["⌘", "P"], description: "Search for and open a file", gif: "/gifs/panels/quick-open.gif" },
      { keys: ["⌘", "⇧", "P"], description: "Open the Command Palette", note: "Useful for running commands that do not have a keyboard shortcut.", gif: "/gifs/panels/command-palette.gif" },
      { keys: ["⌘", "⇧", "E"], description: "Show the File Explorer sidebar", gif: "/gifs/panels/file-explorer.gif" },
      { keys: ["⌘", "⇧", "M"], description: "Expand or collapse the Problems panel", gif: "/gifs/panels/toggle-problems.gif" },
      { keys: ["⌘", "⇧", "U"], description: "Expand or collapse the Output panel", gif: "/gifs/panels/toggle-output.gif" },
      { keys: ["⌃", "-"], description: "Go back", note: "Simulates the back button in the top bar.", gif: "/gifs/panels/go-back.gif" },
      { keys: ["⌃", "⇧", "-"], description: "Go forward", note: "Simulates the forward button in the top bar.", gif: "/gifs/panels/go-forward.gif" },
      { keys: ["⌘", ","], description: "Open settings", gif: "/gifs/panels/open-settings.gif" },
      { keys: ["⌘", "K", "then", "⌘", "S"], description: "Show all keyboard shortcuts", note: "Use this screen to view, add, or edit shortcuts.", gif: "/gifs/panels/keyboard-shortcuts.gif" }
    ]
  };
