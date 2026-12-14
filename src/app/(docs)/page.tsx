import { categories } from "@/content/shortcuts";
import { ShortcutCategory } from "@/features/shortcuts/components/ShortcutCategory";
export default function Home() { return <ShortcutCategory category={categories[0]}/>; }
