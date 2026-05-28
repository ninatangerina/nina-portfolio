import { useParams, Link, Navigate } from 'react-router-dom';
import { caseStudies } from '../data/caseStudies';
import styles from './CaseStudy.module.css';

export default function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) return <Navigate to="/work" replace />;

  const idx = caseStudies.indexOf(study);
  const next = caseStudies[idx + 1] ?? caseStudies[0];

  const isPlaceholder = (text: string) => text.startsWith('[PLACEHOLDER');

  return (
    <main id="main-content">
      {/* ─── Header ──────────────────────────────────────── */}
      <div className={styles.hero}>
        <div className="container">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/work">Work</Link>
            <span aria-hidden="true"> / </span>
            <span>{study.title}</span>
          </nav>
          <ul className={styles.tags} aria-label="Tags">
            {study.tags.map((t) => (
              <li key={t} className={styles.tag}>{t}</li>
            ))}
          </ul>
          <h1 className={styles.title}>{study.title}</h1>
          <p className={styles.subtitle}>{study.subtitle}</p>
        </div>
      </div>

      {/* ─── Hero image ───────────────────────────────────── */}
      <div className={styles.imageWrap}>
        {/* PLACEHOLDER: replace with final asset */}
        <img
          src={study.image}
          alt={study.imageAlt}
          loading="lazy"
          className={styles.image}
        />
      </div>

      {/* ─── Body ─────────────────────────────────────────── */}
      <article className={['container', styles.body].join(' ')}>

        <section className={styles.block} aria-labelledby="context-heading">
          <h2 id="context-heading" className={styles.blockLabel}>Context</h2>
          {isPlaceholder(study.context)
            ? <div className="placeholder">{study.context}</div>
            : <p>{study.context}</p>}
        </section>

        {study.problem && <section className={styles.block} aria-labelledby="problem-heading">
          <h2 id="problem-heading" className={styles.blockLabel}>The Problem</h2>
          {isPlaceholder(study.problem)
            ? <div className="placeholder">{study.problem}</div>
            : <p>{study.problem}</p>}
        </section>}

        <section className={styles.block} aria-labelledby="what-heading">
          <h2 id="what-heading" className={styles.blockLabel}>What Nina Did</h2>
          <ol className={styles.steps}>
            {study.steps.map((step, i) =>
              isPlaceholder(step)
                ? <li key={i}><div className="placeholder">{step}</div></li>
                : <li key={i}>{step}</li>
            )}
          </ol>
        </section>

        <section className={styles.block} aria-labelledby="outcomes-heading">
          <h2 id="outcomes-heading" className={styles.blockLabel}>Outcomes</h2>
          <ul className={styles.outcomes}>
            {study.outcomes.map((o, i) =>
              isPlaceholder(o)
                ? <li key={i}><div className="placeholder">{o}</div></li>
                : <li key={i}>{o}</li>
            )}
          </ul>
        </section>

      </article>

      {/* ─── Next case study ──────────────────────────────── */}
      <nav className={styles.nextWrap} aria-label="Next case study">
        <div className="container">
          <span className="label">Next</span>
          <Link to={`/work/${next.slug}`} className={styles.nextLink}>
            {next.title} — {next.subtitle} →
          </Link>
        </div>
      </nav>
    </main>
  );
}
