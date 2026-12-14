import { motion } from "framer-motion";
import { contact } from "../data";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-content px-6 py-24 md:px-10">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="rounded-2xl border border-line-light bg-card px-8 py-16 text-center shadow-sm dark:border-line dark:bg-surface dark:shadow-none md:px-16"
      >
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink dark:text-paper md:text-5xl">
          Let's work together
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-muted-light dark:text-muted">
          Open to full-stack roles and freelance projects. Reach me wherever
          is easiest for you.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href={`mailto:${contact.email}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink"
          >
            Email me
          </motion.a>
          <motion.a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-line-light px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-amber hover:text-amber-ink dark:border-line dark:text-paper dark:hover:text-amber"
          >
            GitHub
          </motion.a>
          <motion.a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-line-light px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-amber hover:text-amber-ink dark:border-line dark:text-paper dark:hover:text-amber"
          >
            LinkedIn
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
}
