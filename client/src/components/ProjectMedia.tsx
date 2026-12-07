import { useEffect, useRef } from "react";
import ProjectArt from "./ProjectArt";
import type { Project } from "../data/projects";

// Save a screen recording as src/assets/projects/<project id>.(mp4|webm) and it
// replaces the placeholder art automatically. An image with the same name
// (png/jpg/jpeg/webp) becomes the video's poster frame, or is shown on its own
// when there is no video.
const byProjectId = (files: Record<string, string>) =>
  Object.fromEntries(
    Object.entries(files).map(([path, url]) => [
      path.replace(/^.*\/|\.\w+$/g, ""),
      url,
    ]),
  );

const videos = byProjectId(
  import.meta.glob<string>("../assets/projects/*.{mp4,webm}", {
    eager: true,
    import: "default",
  }),
);
const images = byProjectId(
  import.meta.glob<string>("../assets/projects/*.{png,jpg,jpeg,webp}", {
    eager: true,
    import: "default",
  }),
);

const ProjectMedia = ({
  project,
  playing = true,
  className = "",
}: {
  project: Project;
  // Pause when hidden, e.g. an inactive carousel slide
  playing?: boolean;
  className?: string;
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = videos[project.id];
  const image = images[project.id];

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (playing && !reduceMotion) el.play().catch(() => {});
    else el.pause();
  }, [playing]);

  if (video) {
    return (
      <video
        ref={videoRef}
        src={video}
        poster={image}
        className={`project-media ${className}`}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
    );
  }

  if (image) {
    return (
      <img src={image} alt="" className={`project-media ${className}`} />
    );
  }

  return <ProjectArt accent={project.accent} className={className} />;
};

export default ProjectMedia;
