
import { motion } from "framer-motion";
import { projects } from "../data";

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-content px-6 py-24 md:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink dark:text-paper">
          Featured projects
        </h2>

        <p className="mt-3 max-w-md text-muted-light dark:text-muted">
          A collection of projects I've built, showcasing my experience with
          frontend and full-stack development.
        </p>
      </motion.div>

      <div className="mt-14 divide-y divide-line-light border-y border-line-light dark:divide-line dark:border-line">
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.45,
              delay: i * 0.08,
              ease: "easeOut",
            }}
            className="grid gap-6 py-10 md:grid-cols-[10rem_1fr] md:gap-12"
          >
            <p className="font-mono text-sm text-muted-light dark:text-muted">
              {project.year}
            </p>

            <div>
              {/* Project Screenshot */}
              <div className="mb-6 overflow-hidden rounded-xl border border-line-light dark:border-line">
                <img
                  src={project.image}
                  alt={`${project.name} project screenshot`}
                  className="h-auto w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>

              <h3 className="font-display text-2xl font-semibold text-ink dark:text-paper">
                {project.name}
              </h3>

              <p className="mt-3 max-w-xl leading-relaxed text-muted-light dark:text-muted">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-sm text-sage-ink dark:text-sage"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {/* Project Links */}
              {project.links && project.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-5">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-sage-ink dark:text-paper dark:hover:text-sage"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
