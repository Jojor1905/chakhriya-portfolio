import Image from "next/image";
import type { EducationItem as EducationItemData } from "@/types/education";

type EducationItemProps = {
  item: EducationItemData;
  index: number;
};

export function EducationItem({
  item,
  index,
}: EducationItemProps) {
  const period = `${item.startYear} – ${
    item.current ? "Present" : item.endYear
  }`;

  return (
    <article className="education-row">
      <div className="education-row__number" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </div>
      <div className="education-row__body">
        <p className="education-row__period">{period}</p>
        <div className="education-row__institution">
          <Image
            className={`education-row__logo education-row__logo--${item.logoVariant}`}
            src={item.logo}
            alt={item.logoAlt}
            width={item.logoWidth}
            height={item.logoHeight}
          />
          <div>
            <h3>{item.institution}</h3>
            <p className="education-row__location">{item.location}</p>
          </div>
        </div>

        <dl className="education-row__details">
          {item.programme ? (
            <div>
              <dt>Programme</dt>
              <dd>{item.programme}</dd>
            </div>
          ) : null}
          {item.faculty ? (
            <div>
              <dt>Faculty</dt>
              <dd>{item.faculty}</dd>
            </div>
          ) : null}
          {item.major ? (
            <div>
              <dt>Major</dt>
              <dd>{item.major}</dd>
            </div>
          ) : null}
          <div>
            <dt>{item.gpaLabel}</dt>
            <dd>{item.gpa}</dd>
          </div>
        </dl>
      </div>

    </article>
  );
}
