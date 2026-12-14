import { useEffect, type RefObject } from "react";
export function useSearchShortcut(input: RefObject<HTMLInputElement | null>) {
    useEffect(() => { function handle(e: KeyboardEvent) { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
    } } window.addEventListener("keydown", handle); return () => window.removeEventListener("keydown", handle); }, [input]);
}
