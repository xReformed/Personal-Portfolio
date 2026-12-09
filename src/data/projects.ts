export type Project = {
  // Also the file name of the project's video/image in src/assets/projects/
  id: string;
  name: string;
  status: "completed" | "in-progress" | "side-project";
  description: string;
  tech: string[];
  accent: string;
  link?: string;
};

export const projects: Project[] = [
  {
    id: "piksel",
    name: "Piksel",
    status: "completed",
    description:
      "Free AI image tools that run entirely in the browser: upscale, remove backgrounds, erase objects and colorize photos on your own GPU, so images never leave your device.",
    tech: ["React", "ONNX Runtime Web", "WebGPU", "Tailwind CSS"],
    accent: "#2dd4a7",
    link: "https://piksel-one.vercel.app",
  },
];

export const statusLabels: Record<Project["status"], string> = {
  completed: "Completed",
  "in-progress": "In progress",
  "side-project": "Side project",
};
