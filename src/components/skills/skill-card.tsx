import Image from "next/image";
import type { SkillCardContent } from "@/types/skill";

type SkillCardProps = {
  card: SkillCardContent;
};

export function SkillCard({ card }: SkillCardProps) {
  return (
    <article className="skills__card">
      <div className="skill-card__visual">
        <Image
          src={card.icon.src}
          alt={card.icon.alt}
          width={30}
          height={30}
          unoptimized
        />
      </div>

      <div className="skill-card__intro">
        <h3>{card.title}</h3>
        <p>{card.description}</p>
        <ul className="skill-card__items">
          {card.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
