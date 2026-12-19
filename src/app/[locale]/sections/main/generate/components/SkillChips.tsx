import { cn } from "@/lib/utils";
import { type FC } from "react";

export type SkillChipsProps = Readonly<{
  skills: string[];
  hiddenSkills: string[];
  onToggle: (skill: string) => void;
}>;

const SkillChips: FC<SkillChipsProps> = ({
  skills,
  hiddenSkills,
  onToggle,
}) => (
  <div className="flex flex-wrap gap-1.5">
    {skills.map((skill) => {
      const isIncluded = !hiddenSkills.includes(skill);

      return (
        <button
          key={skill}
          type="button"
          aria-pressed={isIncluded}
          onClick={() => onToggle(skill)}
          className={cn(
            "cursor-pointer rounded-full border px-2.5 py-1 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-primary",
            isIncluded
              ? "border-primary/40 bg-primary/10"
              : "border-dashed text-muted-foreground line-through",
          )}
        >
          {skill}
        </button>
      );
    })}
  </div>
);

export default SkillChips;
