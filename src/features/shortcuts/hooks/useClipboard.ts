import { useEffect, useRef, useState } from "react";
import { shortcutText } from "../utils/formatKeys";
export function useClipboard() {
    const [copied, setCopied] = useState("");
    const [error, setError] = useState("");
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const attempt = useRef(0);
    useEffect(() => () => { attempt.current++; if (timer.current)
        clearTimeout(timer.current); }, []);
    async function copy(keys: string[], id: string) {
        const current = ++attempt.current;
        if (timer.current)
            clearTimeout(timer.current);
        setCopied("");
        setError("");
        try {
            await navigator.clipboard.writeText(shortcutText(keys));
            if (current !== attempt.current)
                return;
            setCopied(id);
        }
        catch {
            if (current !== attempt.current)
                return;
            setError("Clipboard unavailable. Select and copy the keys manually.");
        }
        timer.current = setTimeout(() => { setCopied(""); setError(""); }, 1600);
    }
    return { copied, error, copy };
}
