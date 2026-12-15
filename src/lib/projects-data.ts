export interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  icon: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "date-night",
    description: "little games for two people in two places",
    link: "https://date-night-with-cutie.vercel.app/",
    icon: "/logo/date-night.webp",
  },
  {
    id: 2,
    title: "pane",
    description: "a neat, native photo viewer for mac",
    link: "https://pane-app.vercel.app/",
    icon: "/logo/pane.webp",
  },
];
