import type { Metadata } from "next";
import { Introduction } from "@/features/introduction/components/Introduction";
export const metadata: Metadata = { title: "Introduction", description: "Learn how to use vscode to find and copy macOS VS Code shortcuts." };
export default function Page() { return <Introduction/>; }
