import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getCategoryNeighbors } from "../utils/getCategory";
import { routes } from "@/lib/routes";
import { Button } from "@/components/ui/button";
export function CategoryPagination({ id }: {
    id: string;
}) { const { previous, next } = getCategoryNeighbors(id); return <nav className="pagebuttons" aria-label="Category pagination">{previous ? <Button asChild><Link href={routes.category(previous.id)} aria-label="Previous section"><ChevronLeft />{previous.title}</Link></Button> : <span />}<Button asChild><Link href={next ? routes.category(next.id) : routes.videos} aria-label={next ? "Next section" : "Video tutorials"}>{next?.title || "Video tutorials"}<ChevronRight /></Link></Button></nav>; }
