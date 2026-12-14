import type { VideoTutorial } from "@/types/video.types";
export function VideoGrid({ videos }: {
    videos: VideoTutorial[];
}) { return <div className="tiles">{videos.map(v => <article className="tile" key={v.title}><iframe title={v.title} src={`https://www.youtube-nocookie.com/embed/${v.videoId}`} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" style={{ width: "100%", aspectRatio: "16/9", border: 0, borderRadius: 8 }}/><h3>{v.title}</h3><p>{v.description}</p></article>)}</div>; }
