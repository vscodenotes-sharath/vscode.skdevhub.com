import type { Category } from "../../types/shortcut.types";

export const editorTabs: Category = {
    id: "editor-tabs", title: "Editor Tab Management",
    description: "Move between open files, reopen closed tabs, and manage split editor groups.",
    shortcuts: [
      { keys: ["⌘", "⇧", "T"], description: "Reopen last closed tab", gif: "/gifs/editor-tabs/reopen-closed-tab.gif" },
      { keys: ["⌃", "Tab"], description: "Navigate between open tabs", note: "Defaults to the most recently used tab. Only shows tabs in the currently active split pane.", gif: "/gifs/editor-tabs/navigate-open-tabs.gif" },
      { keys: ["⌘", "W"], description: "Close current tab", gif: "/gifs/editor-tabs/close-current-tab.gif" },
      { keys: ["⌘", "K", "then", "⌘", "W"], description: "Close all tabs", gif: "/gifs/editor-tabs/close-all-tabs.gif" },
      { keys: ["⌃", "⌘", "Right / Left"], description: "Move current tab to the split pane to the left or right", note: "Moving right creates a new pane if one does not exist.", gif: "/gifs/editor-tabs/move-tab-to-split.gif" },
      { keys: ["⌘", "1 / 2 / 3…"], description: "Focus the split pane corresponding with the number pressed", gif: "/gifs/editor-tabs/focus-split-pane.gif" }
    ]
  };
