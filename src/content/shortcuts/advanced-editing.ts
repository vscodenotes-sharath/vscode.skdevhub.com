import type { Category } from "../../types/shortcut.types";

export const advancedEditing: Category = {
    id: "advanced-editing", title: "Advanced Text Editing",
    description: "Edit faster with autocomplete, indentation, line movement, and code folding.",
    shortcuts: [
      { keys: ["⌘", "Space"], description: "Trigger autocomplete suggestions", gif: "/gifs/advanced-editing/trigger-autocomplete.gif" },
      { keys: ["Tab / Enter"], description: "Accept autocomplete suggestion", gif: "/gifs/advanced-editing/accept-autocomplete.gif" },
      { keys: ["⌘", "D"], description: "Add the next matching text to the selection", note: "If nothing is selected, selects the word under the cursor. Useful for editing repeated variable names.", gif: "/gifs/advanced-editing/select-next-match.gif" },
      { keys: ["⌘", "]"], description: "Indent current line", gif: "/gifs/advanced-editing/indent.gif" },
      { keys: ["⇧", "Tab"], description: "Outdent current line", gif: "/gifs/advanced-editing/outdent-shift-tab.gif" },
      { keys: ["⌘", "["], description: "Outdent current line", gif: "/gifs/advanced-editing/outdent-command-bracket.gif" },
      { keys: ["⌘", "⇧", "K"], description: "Delete current line", gif: "/gifs/advanced-editing/delete-line.gif" },
      { keys: ["⌘", "⌥", "] / ["], description: "Uncollapse or collapse current region", note: "Also called unfolding and folding.", gif: "/gifs/advanced-editing/fold-unfold.gif" },
      { keys: ["⌘", "Enter"], description: "Add a newline below the current line", gif: "/gifs/advanced-editing/newline-below.gif" },
      { keys: ["⌘", "⇧", "Enter"], description: "Add a newline above the current line", gif: "/gifs/advanced-editing/newline-above.gif" },
      { keys: ["⌘", "."], description: "Show problem quick fixes", note: "Place the cursor over an editor warning or error.", gif: "/gifs/advanced-editing/quick-fix.gif" },
      { keys: ["⌥", "Up / Down"], description: "Move line up or down", gif: "/gifs/advanced-editing/move-line.gif" },
      { keys: ["⇧", "⌥", "A"], description: "Comment out only selected text", note: "Uses a block comment for the selected text rather than the whole line.", gif: "/gifs/advanced-editing/block-comment.gif" }
    ]
  };
