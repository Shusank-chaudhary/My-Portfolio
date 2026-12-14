import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line-light/70 bg-paper/85 backdrop-blur transition-colors dark:border-line/70 dark:bg-ink/85">
      <nav className="mx-auto flex max-w-content items-center justify-between px-6 py-5 md:px-10">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight text-ink dark:text-paper"
        >
          Shusank Chaudhary
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted-light transition-colors hover:text-ink dark:text-muted dark:hover:text-paper"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="rounded-full border border-line-light px-4 py-2 text-sm text-ink transition-colors hover:border-amber hover:text-amber-ink dark:border-line dark:text-paper dark:hover:text-amber md:hidden"
          >
            Contact
          </a>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
