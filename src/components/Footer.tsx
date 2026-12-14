export default function Footer() {
  return (
    <footer className="border-t border-line-light px-6 py-8 transition-colors dark:border-line md:px-10">
      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-3 text-sm text-muted-light dark:text-muted md:flex-row">
        <p>© {new Date().getFullYear()} Shusank Chaudhary</p>
        {/* <p>Built with React, TypeScript &amp; Tailwind CSS</p> */}
      </div>
    </footer>
  );
}
