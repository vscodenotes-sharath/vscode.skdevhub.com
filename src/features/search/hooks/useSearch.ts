import { useMemo, useState } from "react";
import { filterShortcuts } from "../utils/filterShortcuts";
export function useSearch() { const [query, setQuery] = useState(""); const results = useMemo(() => filterShortcuts(query), [query]); return { query, setQuery, results }; }
