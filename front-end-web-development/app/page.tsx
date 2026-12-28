const capabilities = [
  {
    number: "01",
    title: "Next.js App Router",
    description:
      "A modern routing foundation with layouts, nested routes, and server-first rendering.",
    tag: "FRAMEWORK",
  },
  {
    number: "02",
    title: "TypeScript",
    description:
      "Typed components and safer application code from the first commit.",
    tag: "LANGUAGE",
  },
  {
    number: "03",
    title: "Tailwind CSS 4",
    description:
      "A utility-first styling system configured through the official PostCSS plugin.",
    tag: "STYLING",
  },
  {
    number: "04",
    title: "ESLint",
    description:
      "Next.js-aware code quality checks, including Core Web Vitals and TypeScript rules.",
    tag: "QUALITY",
  },
];

export default function Home() {
  return (
    <main className="site-shell" id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Front-End Web Development home">
          <span className="brand-mark" aria-hidden="true">
            FE
          </span>
          <span>Front-End Web Development</span>
        </a>

        <a
          className="topbar-link"
          href="https://github.com/hasnatnadim/custom-wp-development"
          target="_blank"
          rel="noreferrer"
        >
          View repository <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" />
            DEVELOPMENT WORKSPACE
          </p>

          <h1 id="hero-title">
            Build the web.
            <br />
            <span>Thoughtfully.</span>
          </h1>

          <p className="hero-description">
            A clean, modern foundation for building fast, accessible, and
            maintainable front-end experiences.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="https://nextjs.org/docs" target="_blank" rel="noreferrer">
              Explore Next.js docs <span aria-hidden="true">↗</span>
            </a>
            <a className="button button-secondary" href="#stack">
              Explore the stack <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-core">
            <span className="art-core-label">FE</span>
            <span className="art-core-caption">FRONT END</span>
          </div>
          <span className="art-chip chip-next">NEXT.JS</span>
          <span className="art-chip chip-react">REACT</span>
          <span className="art-chip chip-ts">TS</span>
          <span className="art-chip chip-css">CSS</span>
        </div>
      </section>

      <section className="stack-section" id="stack" aria-labelledby="stack-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE FOUNDATION</p>
            <h2 id="stack-title">A focused development stack.</h2>
          </div>
          <p className="section-note">
            Everything needed to start building, already organised in one
            dedicated project.
          </p>
        </div>

        <div className="capability-grid">
          {capabilities.map((capability) => (
            <article className="capability-card" key={capability.number}>
              <div className="card-topline">
                <span className="card-number">{capability.number}</span>
                <span className="card-tag">{capability.tag}</span>
              </div>
              <h3>{capability.title}</h3>
              <p>{capability.description}</p>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>Front-End Web Development</span>
        <span>Next.js 16 · React · TypeScript · Tailwind CSS</span>
      </footer>
    </main>
  );
}
