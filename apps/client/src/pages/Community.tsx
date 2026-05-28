import { communityEntries } from '../data/community';
import styles from './Community.module.css';

export default function Community() {
  return (
    <main id="main-content" className="container section">
      <header className={styles.header}>
        <span className="label">Community</span>
        <h1 className={styles.heading}>Volunteering & Community</h1>
      </header>

      <ul className={styles.list} role="list">
        {communityEntries.map((entry, i) => (
          <li key={i} className={styles.entry} role="listitem">
            <div className={styles.meta}>
              <span className={styles.period}>{entry.period}</span>
              <span className={styles.org}>{entry.organization}</span>
            </div>
            <article className={styles.body}>
              <h2 className={styles.role}>{entry.role}</h2>
              {entry.description && (entry.description.startsWith('[PLACEHOLDER')
                ? <div className="placeholder">{entry.description}</div>
                : <p>{entry.description}</p>)}
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
