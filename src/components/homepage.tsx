import Image from "next/image";
import { ActivityList } from "@/components/activity/activity-list";
import { CertificateSlider } from "@/components/certificate/certificate-slider";
import { ContactSection } from "@/components/contact/contact-section";
import { EducationTimeline } from "@/components/education/education-timeline";
import { HeroHeading } from "@/components/hero/hero-heading";
import { HeroPortrait } from "@/components/hero/hero-portrait";
import { HeroScene } from "@/components/hero/hero-scene";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { ProjectGallery } from "@/components/project/project-gallery";
import { MethodChipList } from "@/components/skills/method-chip-list";
import { SkillCard } from "@/components/skills/skill-card";
import { ToolLogoGrid } from "@/components/skills/tool-logo-grid";
import { activities as activityItems } from "@/content/activities";
import { certificates } from "@/content/certificates";
import { contactDetails } from "@/content/contact";
import { education } from "@/content/education";
import { internshipExperience } from "@/content/internship";
import { projects } from "@/content/projects";
import {
  methodsAndFrameworks,
  skillCards,
  toolLogos,
} from "@/content/skills";
import type { Dictionary } from "@/content/types";
import { SiteHeader } from "./site-header";

type HomePageProps = {
  dictionary: Dictionary;
};

export function HomePage({ dictionary }: HomePageProps) {
  const {
    nav,
    hero,
    profileSummary,
    work,
    activities,
    achievements,
    about,
    skills,
    contact,
    footer,
  } = dictionary;
  const selectedProjects = projects
    .filter(
      (project) =>
        project.experienceType !== "internship" || project.homepageDetailPage,
    )
    .sort(
      (a, b) => (b.homepagePriority ?? 0) - (a.homepagePriority ?? 0),
    );
  const internshipProjects = projects.filter(
    (project) =>
      project.experienceType === "internship" && !project.homepageDetailPage,
  );
  const internshipPeriod = [
    internshipExperience.organisation,
    internshipExperience.period,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <SiteHeader nav={nav} tone="dark" />
      <main id="top">
        <div className="hero" aria-labelledby="hero-title">
          <HeroScene>
            <div className="hero__content">
              <p className="hero__label">{hero.label}</p>
              <HeroHeading id="hero-title" title={hero.title} />
              <p className="hero__subtitle">{hero.subtitle}</p>
              {hero.supportingText ? (
                <p className="hero__supporting">{hero.supportingText}</p>
              ) : null}
              <div className="hero__actions">
                <a
                  className="button button--primary"
                  href="/docs/Chakhriya-Kora-CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open CV"
                >
                  {hero.primaryAction}
                </a>
                <a
                  className="button hero-linkedin"
                  href={contactDetails.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LinkedIn profile"
                >
                  <Image className="hero-linkedin__logo" src="/Image/icons/linkedin.svg" alt="" width={112} height={28} unoptimized aria-hidden="true" />
                </a>
              </div>
              <dl className="hero__facts" aria-label="Profile summary">
                {profileSummary.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <HeroPortrait />
          </HeroScene>
        </div>

        <section
          className="section about"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-container site-container">
            <header className="about__header">
              <p className="about__label">{about.kicker}</p>
              <h2 id="about-title">{about.title.base} <span className="about__title-accent">{about.title.accent}</span></h2>
            </header>
            <div className="about__layout">
              <div className="about__image-frame">
                <Image
                  className="about__image"
                  src="/Image/profile/me.jpg"
                  alt="Portrait of Chakhriya Korada"
                  width={1236}
                  height={1325}
                  sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1199px) 42vw, 520px"
                />
              </div>
              <div className="about__body-column">
                {about.body.map((paragraph, index) => (
                  <p className={`about__body${index === 0 ? " about__body--lead" : ""}`} key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <EducationTimeline education={education} />

        <section
          className="section skills"
          id="skills"
          aria-labelledby="skills-title"
        >
          <div className="section-container site-container">
            <Reveal className="section-heading skills__heading" as="header" distance={24}>
              <p className="section-kicker">{skills.label}</p>
              <h2 id="skills-title">{skills.title}</h2>
              <p>{skills.subtitle}</p>
            </Reveal>
            <StaggerGroup className="skills__grid">
              {skillCards.map((card) => (
                <StaggerItem key={card.title}><SkillCard card={card} /></StaggerItem>
              ))}
            </StaggerGroup>
            <Reveal
              className="tools-logo-wall"
              as="div"
              distance={18}
              aria-labelledby="tools-logo-title"
            >
              <h3 id="tools-logo-title">Selected Tools</h3>
              <ToolLogoGrid tools={toolLogos} />
            </Reveal>
            <Reveal
              className="methods-frameworks"
              as="div"
              distance={18}
              aria-labelledby="methods-frameworks-title"
            >
              <h3 id="methods-frameworks-title">Methods &amp; Frameworks</h3>
              <MethodChipList methods={methodsAndFrameworks} />
            </Reveal>
          </div>
        </section>

        <section
          className="section selected-work"
          id="projects"
          aria-labelledby="work-title"
        >
          <div className="section-container site-container">
            <Reveal className="section-heading projects-header" as="header" distance={24}>
              <h2 id="work-title">{work.title}</h2>
              <p>{work.intro}</p>
            </Reveal>
            <ProjectGallery
              projects={selectedProjects}
              showCardMetadata={false}
            />
          </div>
        </section>

        <section
          className="section internship"
          id="internship"
          aria-labelledby="internship-title"
        >
          <div className="section-container site-container internship-inner">
            <div className="section-heading internship__heading">
              <Reveal as="div" distance={18}>
                <p className="section-kicker">{internshipExperience.kicker}</p>
                <h2 id="internship-title">{internshipExperience.title}</h2>
              </Reveal>
              <Reveal className="internship__meta" as="div" distance={18} delay={0.06}>
                <div className="internship-company">
                  <Image
                    className="internship-company__logo"
                    src="/Image/icons/allmass.png"
                    alt="Allmass Idea logo"
                    width={48}
                    height={48}
                  />
                  <p className="internship__period">{internshipPeriod}</p>
                </div>
              </Reveal>
              <Reveal
                className="internship__intro internship-body"
                as="div"
                distance={18}
                delay={0.08}
              >
                <p>{internshipExperience.intro}</p>
              </Reveal>
            </div>
            <ProjectGallery projects={internshipProjects} />
          </div>
        </section>

        <section
          className="section activities"
          id="activity"
          aria-labelledby="activities-title"
        >
          <div className="section-container site-container">
            <Reveal className="section-heading" as="header" distance={24}>
              <p className="section-kicker">{activities.kicker}</p>
              <h2 id="activities-title">{activities.title}</h2>
              <p>{activities.intro}</p>
            </Reveal>
            <ActivityList activities={activityItems} />
          </div>
        </section>

        <section
          className="section achievements"
          id="certificate"
          aria-labelledby="achievements-title"
        >
          <div className="section-container site-container">
            <Reveal className="achievements__intro" as="div" distance={24}>
              <p className="section-kicker">{achievements.kicker}</p>
              <h2 id="achievements-title">{achievements.title}</h2>
              <p>{achievements.note}</p>
            </Reveal>
            <Reveal as="div" distance={0} delay={0.08} scale={0.985}>
              <CertificateSlider certificates={certificates} />
            </Reveal>
          </div>
        </section>

          <ContactSection contact={contact} footer={footer} />
      </main>
    </>
  );
}
