"use client";

import { StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import type { Project } from "@/types/project";
import { ProjectCard } from "./project-card";

type ProjectGridProps = {
  projects: Project[];
  returnTo?: string;
  showCardMetadata?: boolean;
  onProjectSelect?: (project: Project, trigger: HTMLButtonElement) => void;
  videoPlaybackEnabled?: boolean;
};

export function ProjectGrid({
  projects,
  returnTo = "/",
  showCardMetadata = true,
  onProjectSelect,
  videoPlaybackEnabled = true,
}: ProjectGridProps) {
  return (
    <StaggerGroup className="project-grid" delay={0.02}>
      {projects.map((project, index) => (
        <StaggerItem key={project.slug}>
          <ProjectCard
            project={project}
            index={index}
            returnTo={returnTo}
            showCardMetadata={showCardMetadata}
            onSelect={project.homepageDetailPage ? undefined : onProjectSelect}
            videoPlaybackEnabled={videoPlaybackEnabled}
          />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
