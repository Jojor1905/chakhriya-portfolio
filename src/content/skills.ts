import type {
  SkillCardContent,
  ToolLogoContent,
} from "@/types/skill";

export const skillCards: SkillCardContent[] = [
  {
    title: "Design & UX",
    description:
      "Tools and UX methods for shaping, prototyping, and evaluating digital experiences.",
    icon: {
      src: "/Image/icons/figma.svg",
      alt: "Figma logo",
    },
  },
  {
    title: "Programming & Development",
    description:
      "Development tools and programming environments used for prototyping and technical implementation.",
    icon: {
      src: "/Image/icons/python.svg",
      alt: "Python logo",
    },
  },
  {
    title: "AI & Computer Vision",
    description:
      "AI and computer-vision tools used for experimentation, dataset preparation, and prototype model development.",
    icon: {
      src: "/Image/icons/roboflow.svg",
      alt: "Roboflow logo",
    },
  },
  {
    title: "Product & Business",
    description:
      "Product and business frameworks used to structure problems, prioritise ideas, and support product decisions.",
    icon: {
      src: "/Image/icons/jira.svg",
      alt: "Jira logo",
    },
  },
];

export const toolLogos: ToolLogoContent[] = [
  { name: "Figma", src: "/Image/icons/figma.svg", alt: "Figma logo" },
  { name: "Notion", src: "/Image/icons/notion.svg", alt: "Notion logo" },
  { name: "Jira", src: "/Image/icons/jira.svg", alt: "Jira logo" },
  { name: "Python", src: "/Image/icons/python.svg", alt: "Python logo" },
  { name: "Git", src: "/Image/icons/git.svg", alt: "Git logo" },
  { name: "GitHub", src: "/Image/icons/github.svg", alt: "GitHub logo" },
  {
    name: "Visual Studio Code",
    src: "/Image/icons/visual-studio-code.svg",
    alt: "Visual Studio Code logo",
  },
  {
    name: "Visual Studio",
    src: "/Image/icons/visual-studio.svg",
    alt: "Visual Studio logo",
  },
  { name: "Kaggle", src: "/Image/icons/kaggle.svg", alt: "Kaggle logo" },
  { name: "OpenCV", src: "/Image/icons/opencv.svg", alt: "OpenCV logo" },
  {
    name: "Roboflow",
    src: "/Image/icons/roboflow.svg",
    alt: "Roboflow logo",
  },
  { name: "YOLO", src: "/Image/icons/yolo.svg", alt: "YOLO logo" },
  {
    name: "Ultralytics",
    src: "/Image/icons/ultralytics.svg",
    alt: "Ultralytics logo",
  },
  {
    name: "ChatGPT",
    src: "/Image/icons/openai-chatgpt.svg",
    alt: "ChatGPT logo",
  },
  { name: "Claude", src: "/Image/icons/claude.svg", alt: "Claude logo" },
  { name: "Gemini", src: "/Image/icons/gemini.svg", alt: "Gemini logo" },
  {
    name: "Gemini CLI",
    src: "/Image/icons/gemini-cli.svg",
    alt: "Gemini CLI logo",
  },
  { name: "Lovable", src: "/Image/icons/lovable.svg", alt: "Lovable logo" },
];

export const methodsAndFrameworks = [
  "Design Thinking",
  "UX Research",
  "Point of View (POV)",
  "User Flow",
  "Wireframing",
  "Prototyping",
  "Usability Testing",
  "Agile / Scrum",
  "Waterfall",
  "SWOT Analysis",
  "Business Model Canvas (BMC)",
  "Customer Journey Mapping",
  "AARRR Framework (Pirate Metrics)",
  "RICE Prioritisation",
] as const;
