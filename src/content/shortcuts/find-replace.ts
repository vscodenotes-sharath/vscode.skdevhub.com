import type { Category } from "../../types/shortcut.types";

export const findReplace: Category = {
    id: "find-replace", title: "Text Find & Replace",
    description: "Search within the current file or across the whole project.",
    shortcuts: [
      { keys: ["⌘", "F"], description: "Find within the current file", gif: "/gifs/find-replace/find-file.gif" },
      { keys: ["⌘", "⌥", "F"], description: "Replace within the current file", gif: "/gifs/find-replace/replace-file.gif" },
      { keys: ["⌘", "⇧", "F"], description: "Find across the project", gif: "/gifs/find-replace/find-project.gif" },
      { keys: ["⌘", "⇧", "H"], description: "Replace across the project", gif: "/gifs/find-replace/replace-project.gif" }
    ]
  };
