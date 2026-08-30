import type {
  SkillCardContent,
  ToolLogoContent,
} from "@/types/skill";

export const skillCards: SkillCardContent[] = [
  {
    title: "AI & Technology",
    description:
      "Technical skills used to investigate ideas and create practical AI-assisted prototypes.",
    items: [
      "Python",
      "Generative AI",
      "Computer Vision",
      "YOLO",
      "OpenCV",
      "API Integration",
      "AI-assisted Prototyping",
    ],
    icon: {
      src: "/Image/icons/roboflow.svg",
      alt: "Roboflow logo",
    },
  },
  {
    title: "Process & Business Analysis",
    description:
      "Methods used to understand how work happens and where a digital solution may help.",
    items: [
      "Workflow Analysis",
      "Process Improvement",
      "Pain Point Identification",
      "Requirements Analysis",
      "Process Mapping",
      "Use Case Analysis",
      "Systems Analysis",
    ],
    icon: {
      src: "/Image/icons/jira.svg",
      alt: "Jira logo",
    },
  },
  {
    title: "Product & User",
    description:
      "User-centered skills that help keep technical solutions understandable and practical.",
    items: [
      "User Research",
      "User Flow",
      "Prototyping",
      "Usability Testing",
      "Figma",
      "UX/UI Design",
    ],
    icon: {
      src: "/Image/icons/figma.svg",
      alt: "Figma logo",
    },
  },
  {
    title: "Tools",
    description:
      "Tools used across research, prototyping, development, and AI experimentation.",
    items: [
      "ChatGPT",
      "Codex CLI",
      "GitHub",
      "Google Colab",
      "Kaggle",
      "Roboflow",
    ],
    icon: {
      src: "/Image/icons/github.svg",
      alt: "GitHub logo",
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
  "Workflow Analysis",
  "Process Improvement",
  "Pain Point Identification",
  "Requirements Analysis",
  "Process Mapping",
  "Use Case Analysis",
  "Systems Analysis",
  "User Research",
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
