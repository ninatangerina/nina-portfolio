import { dellRoles, priorRoles, education, certifications } from '../data/resume';
import type { Role } from '../data/resume';
import styles from './Resume.module.css';

function RoleCard({ role }: { role: Role }) {
  const isPlaceholder = role.title.startsWith('[PLACEHOLDER');
  return (
    <article className={styles.role}>
      <div className={styles.roleMeta}>
        <span className={styles.period}>{role.period}</span>
        <span className={styles.company}>{role.company}</span>
      </div>
      <div className={styles.roleBody}>
        <h3 className={styles.roleTitle}>{role.title}</h3>
        {isPlaceholder
          ? <div className="placeholder">{role.description}</div>
          : <p>{role.description}</p>}
      </div>
    </article>
  );
}

export default function Resume() {
  return (
    <main id="main-content" className="container section">
      <header className={styles.header}>
        <span className="label">Resume</span>
        <h1 className={styles.heading}>Experience</h1>
        <p className={styles.intro}>
          Nina Vital · Lead Product Designer · Porto Alegre, Brazil ·{' '}
          <a href="mailto:hello@ninavital.com.br">hello@ninavital.com.br</a>
        </p>
      </header>

      {/* Dell Technologies */}
      <section aria-labelledby="dell-heading" className={styles.section}>
        <h2 id="dell-heading" className={styles.sectionLabel}>
          Dell Technologies <span className={styles.sectionPeriod}>2018 – Present</span>
        </h2>
        <div className={styles.timeline}>
          {dellRoles.map((r, i) => <RoleCard key={i} role={r} />)}
        </div>
      </section>

      {/* Prior roles */}
      <section aria-labelledby="prior-heading" className={styles.section}>
        <h2 id="prior-heading" className={styles.sectionLabel}>Prior Experience</h2>
        <div className={styles.timeline}>
          {priorRoles.map((r, i) => <RoleCard key={i} role={r} />)}
        </div>
      </section>

      {/* Education */}
      <section aria-labelledby="edu-heading" className={styles.section}>
        <h2 id="edu-heading" className={styles.sectionLabel}>Education</h2>
        {education.map((e, i) => (
          <div key={i} className={styles.eduItem}>
            {e.degree.startsWith('[PLACEHOLDER')
              ? <div className="placeholder">{e.degree}</div>
              : (
                <>
                  <span className={styles.period}>{e.year}</span>
                  <div>
                    <p className={styles.roleTitle}>{e.degree}</p>
                    <p className={styles.company}>{e.institution}</p>
                  </div>
                </>
              )}
          </div>
        ))}
      </section>

      {/* Certifications */}
      <section aria-labelledby="cert-heading" className={styles.section}>
        <h2 id="cert-heading" className={styles.sectionLabel}>Certifications</h2>
        <ul className={styles.certList}>
          {certifications.map((c, i) => (
            <li key={i} className={styles.certItem}>
              <span className={styles.certName}>{c.name}</span>
              <span className={styles.certMeta}>
                {c.issuer.startsWith('[PLACEHOLDER') ? '' : `${c.issuer}, `}{c.year}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
