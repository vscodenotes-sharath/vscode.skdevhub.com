import Link from 'next/link';
import { Command } from 'lucide-react';
export function Brand({ mobile = false }: { mobile?: boolean }) {
  return (
    <Link href="/" className="brand" aria-label="vscode home">
      <span className="logo">
        <Command size={22} />
      </span>
      <span className={mobile ? '' : 'brand-copy'}>
        VS<strong>Code</strong>
        {!mobile && <small>VS Code reference</small>}
      </span>
    </Link>
  );
}
