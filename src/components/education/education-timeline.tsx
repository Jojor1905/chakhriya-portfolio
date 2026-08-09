"use client";

import { EducationItem } from "@/components/education/education-item";
import { Reveal, StaggerGroup, StaggerItem, motionTokens } from "@/components/motion/reveal";
import type { EducationSection } from "@/types/education";

type EducationTimelineProps = {
  education: EducationSection;
};

export function EducationTimeline({
  education,
}: EducationTimelineProps) {
  return (
    <section
      className="section education"
      id="education"
      aria-labelledby="education-title"
    >
      <div className="section-container site-container education__container">
        <Reveal className="section-heading education__heading" as="header" distance={motionTokens.headingDistance}>
          <h2 id="education-title">{education.title}</h2>
          <p>{education.subtitle}</p>
        </Reveal>

        <div className="education-timeline">
          <StaggerGroup
            className="education-timeline__list"
            aria-label="Education milestones"
            as="ol"
          >
            {education.items.map((item, index) => (
              <StaggerItem as="li" key={`${item.institution}-${item.startYear}`} distance={motionTokens.paragraphDistance}>
                <EducationItem item={item} index={index} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
