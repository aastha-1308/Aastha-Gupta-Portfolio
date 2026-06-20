export type ActivePage = "home" | "msc" | "png" | "kaizen";

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  readTime: string;
  description: string;
  tag?: string;
  role: string;
  timeline: string;
  tools: string;
  projectType: string;
}

export interface WorkspacePanel {
  id: string;
  title: string;
  type: "chart" | "orderbook" | "wallet" | "alerts";
  w: number; // grid column width span
  h: number; // grid row height span
}
