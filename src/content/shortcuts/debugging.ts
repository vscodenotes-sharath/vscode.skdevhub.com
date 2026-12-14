import type { Category } from "../../types/shortcut.types";

export const debugging: Category = {
    id: "debugging", title: "Debugging",
    description: "Set breakpoints and control the debugger while inspecting your code.",
    shortcuts: [
      { keys: ["F9"], description: "Add or remove breakpoint on current line", gif: "/gifs/debugging/toggle-breakpoint.gif" },
      { keys: ["⇧", "F9"], description: "Add or remove inline breakpoint at cursor", gif: "/gifs/debugging/inline-breakpoint.gif" },
      { keys: ["F5"], description: "Start debugger or continue", note: "If the debugger is already running, jumps to the next breakpoint.", gif: "/gifs/debugging/start-continue.gif" },
      { keys: ["⇧", "F5"], description: "Stop debugger", gif: "/gifs/debugging/stop.gif" },
      { keys: ["⌘", "⇧", "F5"], description: "Restart debugger", gif: "/gifs/debugging/restart.gif" },
      { keys: ["F6"], description: "Pause debugger", gif: "/gifs/debugging/pause.gif" },
      { keys: ["F11"], description: "Step into", gif: "/gifs/debugging/step-into.gif" },
      { keys: ["⇧", "F11"], description: "Step out", gif: "/gifs/debugging/step-out.gif" },
      { keys: ["F10"], description: "Step over", gif: "/gifs/debugging/step-over.gif" }
    ]
  };
