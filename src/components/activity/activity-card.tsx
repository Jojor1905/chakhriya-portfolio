"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type TransitionEvent } from "react";
import {
  ArrowDownIcon,
  ArrowUpRightIcon,
} from "@/components/icons/arrow-icons";
import type { Activity } from "@/types/activity";

type ActivityCardProps = {
  activity: Activity;
  index: number;
};

export function ActivityCard({ activity, index }: ActivityCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldScrollAfterCollapse = useRef(false);
  const cardClassName = [
    "activity-card",
    activity.href ? "activity-card--linked" : "",
  ]
    .filter(Boolean)
    .join(" ");
  const imageFit = activity.imageFit ?? "cover";
  const detailsId = `activity-details-${index}`;

  const scrollToActivitySection = () => {
    const activitySection = document.getElementById("activity");

    if (!activitySection) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    activitySection.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleDetailsToggle = () => {
    if (!isExpanded) {
      shouldScrollAfterCollapse.current = false;
      setIsExpanded(true);
      return;
    }

    shouldScrollAfterCollapse.current = true;
    setIsExpanded(false);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.requestAnimationFrame(() => {
        if (!shouldScrollAfterCollapse.current) {
          return;
        }

        shouldScrollAfterCollapse.current = false;
        scrollToActivitySection();
      });
    }
  };

  const handleCollapseTransitionEnd = (
    event: TransitionEvent<HTMLDivElement>,
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "grid-template-rows" ||
      !shouldScrollAfterCollapse.current
    ) {
      return;
    }

    shouldScrollAfterCollapse.current = false;
    scrollToActivitySection();
  };

  return (
    <article
      className={cardClassName}
      data-expanded={isExpanded || undefined}
    >
      <div
        className={`activity-card__media${
          activity.image ? "" : " activity-card__media--placeholder"
        }`}
      >
        {activity.image ? (
          <Image
            src={activity.image}
            alt={activity.imageAlt}
            fill
            className={`activity-card__image activity-card__image--${imageFit}`}
            sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1099px) 46vw, 30vw"
          />
        ) : (
          <span className="activity-card__placeholder-label">
            Activity image
          </span>
        )}
      </div>

      <div className="activity-card__content">
        <div className="activity-card__meta">
          <p>{activity.category}</p>
          <time dateTime={activity.year}>{activity.year}</time>
        </div>

        <h3>{activity.title}</h3>
        <p className="activity-card__organiser">
          <span>Organiser</span>
          {activity.organiser}
        </p>
        <p className="activity-card__summary">
          {activity.cardSummary ?? activity.summary}
        </p>

        <div
          className="activity-card__details-panel"
          id={detailsId}
          aria-hidden={!isExpanded}
          onTransitionEnd={handleCollapseTransitionEnd}
        >
          <div className="activity-card__details-panel-inner">
            <dl className="activity-card__details">
              <div className="activity-card__detail activity-card__detail--role">
                <dt>Role</dt>
                <dd>{activity.role}</dd>
              </div>
              <div className="activity-card__detail">
                <dt>Contribution</dt>
                <dd>{activity.contribution}</dd>
              </div>
              <div className="activity-card__detail">
                <dt>Outcome / Key learning</dt>
                <dd>{activity.outcome}</dd>
              </div>
            </dl>

            {activity.skills?.length ? (
              <ul className="activity-card__skills" aria-label="Skills and methods">
                {activity.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            ) : null}

            {activity.href ? (
              <Link
                className="activity-card__link"
                href={activity.href}
                tabIndex={isExpanded ? undefined : -1}
                aria-label={`View activity: ${activity.title}`}
              >
                View activity
                <ArrowUpRightIcon className="arrow-icon" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </div>

        <button
          className="activity-card__details-toggle"
          type="button"
          aria-expanded={isExpanded}
          aria-controls={detailsId}
          onClick={handleDetailsToggle}
        >
          <span>{isExpanded ? "Show less" : "View details"}</span>
          <ArrowDownIcon
            className="activity-card__toggle-icon"
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
