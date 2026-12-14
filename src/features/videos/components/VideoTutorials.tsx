import { Video } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/common/SectionHeading";
import { videoTutorials } from "@/content/videos/tutorials";
import { VideoGrid } from "./VideoGrid";
export function VideoTutorials() { const published = videoTutorials.filter(v => /^[A-Za-z0-9_-]{11}$/.test(v.videoId)); return <section><SectionHeading eyebrow="WATCH & LEARN" title="Video tutorials" description="Practical VS Code walkthroughs and keyboard workflows."/>{published.length ? <VideoGrid videos={published}/> : <Card className="coming-soon"><span className="soon-icon"><Video /></span><span className="badge">In development</span><h3>Coming Soon</h3><p>Video tutorials and step-by-step walkthroughs will be added here. Explore the animated shortcut demonstrations in the meantime.</p></Card>}</section>; }
