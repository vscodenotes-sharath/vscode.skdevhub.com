import Link from "next/link";
export default function NotFound() { return <main style={{maxWidth: 640, margin: "80px auto", padding: 24}}><h1>Page not found</h1><p>This vscode page does not exist.</p><Link href="/" style={{color: "var(--accent)"}}>← Back to shortcuts</Link></main>; }
