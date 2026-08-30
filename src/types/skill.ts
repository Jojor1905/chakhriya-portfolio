export type SkillCardContent = {
  title: string;
  description: string;
  items: readonly string[];
  icon: {
    src: string;
    alt: string;
  };
};

export type ToolLogoContent = {
  name: string;
  src: string;
  alt: string;
};
