import type { Metadata } from "next";
import { VideoTutorials } from "@/features/videos/components/VideoTutorials";
export const metadata: Metadata = { title: "Video tutorials", description: "Video walkthroughs for VS Code keyboard shortcuts." };
export default function Page() { return <VideoTutorials/>; }
