import { motion } from "framer-motion";
import { skills } from "../data";

function SkillChip({ name, color }: { name: string; color: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3 rounded-full border border-line-light bg-card px-6 py-3 shadow-sm dark:border-line dark:bg-surface dark:shadow-none">
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="font-display text-lg text-ink dark:text-paper">
        {name}
      </span>
    </div>
  );
}

export default function Skills() {
  // Duplicate the list so the CSS animation can loop seamlessly at -50%.
  const loop = [...skills, ...skills];

  return (
    <section
      id="skills"
      className="mx-auto max-w-content px-6 py-24 md:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-center"
      >
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-paper">
          Skills
        </h2>
        <p className="mx-auto mt-3 max-w-md text-muted-light dark:text-muted">
          The tools I reach for at each layer of a full-stack build.
        </p>
      </motion.div>

      <div className="marquee-track mt-14 flex min-h-[80px] items-center overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 [animation-play-state:running] hover:[animation-play-state:paused]">
          {loop.map((skill, i) => (
            <SkillChip key={`${skill.name}-${i}`} name={skill.name} color={skill.color} />
          ))}
        </div>
      </div>
    </section>
  );
}
