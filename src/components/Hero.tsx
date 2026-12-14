import { motion } from "framer-motion";
import { stack } from "../data";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <motion.section
      id="top"
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto grid max-w-content gap-16 px-6 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:px-10 md:pb-32 md:pt-24"
    >
      <div className="flex flex-col justify-center">
        <motion.p variants={item} className="font-mono text-sm text-sage-ink dark:text-sage">
          Hi, I'm Shusank
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink dark:text-paper md:text-6xl"
        >
          MERN stack
          <br />
          developer
        </motion.h1>
        <motion.p
          variants={item}
          className="mt-6 max-w-md text-base leading-relaxed text-muted-light dark:text-muted"
        >
          I build full-stack web applications using React, Node.js and
          MongoDB — from the interface a user touches down to the database
          that remembers them.
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <motion.a
            href="#projects"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-amber px-6 py-3 text-sm font-medium text-ink"
          >
            View projects
          </motion.a>
          <motion.a
            href="/Shusank_Chaudhary_CV.pdf"
            download
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full border border-line-light px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-amber hover:text-amber-ink dark:border-line dark:text-paper dark:hover:text-amber"
          >
            Download CV
          </motion.a>
        </motion.div>
      </div>

      {/* Signature element: the MERN stack drawn literally as four load-bearing layers */}
      <motion.div variants={container} className="flex flex-col justify-center gap-3">
        {stack.map((layer, i) => (
          <motion.div
            key={layer.letter}
            variants={item}
            whileHover={{ x: 4 }}
            className="flex items-center gap-4 rounded-lg border border-line-light bg-card px-5 py-4 shadow-sm transition-colors dark:border-line dark:bg-surface dark:shadow-none"
            style={{ marginLeft: `${i * 12}px` }}
          >
            <span
              className="font-display text-2xl font-semibold"
              style={{ color: layer.color }}
            >
              {layer.letter}
            </span>
            <div>
              <p className="font-medium text-ink dark:text-paper">{layer.name}</p>
              <p className="text-xs text-muted-light dark:text-muted">{layer.role}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
