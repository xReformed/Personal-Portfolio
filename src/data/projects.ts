export type Project = {
  // Also the file name of the project's video/image in src/assets/projects/
  id: string;
  name: string;
  status: "completed" | "in-progress" | "side-project";
  description: string;
  tech: string[];
  accent: string;
  // Shown in order under the project, e.g. a live demo and its source code
  links?: { label: string; url: string }[];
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
    links: [{ label: "View project", url: "https://piksel-one.vercel.app" }],
  },
  {
    id: "star-guardian-orianna-gx",
    name: "Star Guardian Orianna GX",
    status: "completed",
    description:
      "A fan-made Star Guardian Orianna makeover for Opera GX in two parts: a browser mod with an animated wallpaper, blue theme, neon cursor and custom starlight shaders, and a companion extension that adds starlight to every page, from click bursts and a stardust trail to an orb that follows your cursor.",
    tech: [
      "JavaScript",
      "Opera GX Mods",
      "Manifest V3",
      "Canvas & SVG",
      "SkSL Shaders",
    ],
    accent: "#5cbbff",
    links: [
      {
        label: "View mod",
        url: "https://github.com/xReformed/Star-Guardian-Orianna-GX-Mod",
      },
      {
        label: "View extension",
        url: "https://github.com/xReformed/Star-Guardian-Orianna-GX-Extension",
      },
    ],
  },
];

export const statusLabels: Record<Project["status"], string> = {
  completed: "Completed",
  "in-progress": "In progress",
  "side-project": "Side project",
};
