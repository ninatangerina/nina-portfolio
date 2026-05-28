import { skillCategories, accessibilityNote } from '../data/skills';
import styles from './Skills.module.css';

export default function Skills() {
  return (
    <main id="main-content" className="container section">
      <header className={styles.header}>
        <span className="label">Skills</span>
        <h1 className={styles.heading}>What I Bring</h1>
      </header>

      {/* Accessibility — surfaced prominently as differentiator */}
      <div className={styles.aceBadge} role="note" aria-label="Accessibility certification">
        <span className={styles.aceLabel}>Accessibility</span>
        <p className={styles.aceText}>{accessibilityNote}</p>
      </div>

      <div className={styles.grid} role="list" aria-label="Skill categories">
        {skillCategories.map((cat) => (
          <article key={cat.name} className={styles.category} role="listitem">
            <h2 className={styles.catName}>{cat.name}</h2>
            {cat.items[0].startsWith('[PLACEHOLDER')
              ? <div className="placeholder">{cat.items[0]}</div>
              : (
                <ul className={styles.items}>
                  {cat.items.map((item) => (
                    <li key={item} className={styles.item}>{item}</li>
                  ))}
                </ul>
              )
            }
          </article>
        ))}
      </div>
    </main>
  );
}
