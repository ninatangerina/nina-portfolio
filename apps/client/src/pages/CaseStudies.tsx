import CaseStudyCard from '../components/CaseStudyCard';
import { caseStudies } from '../data/caseStudies';
import styles from './CaseStudies.module.css';

export default function CaseStudies() {
  return (
    <main id="main-content" className="container section">
      <header className={styles.header}>
        <span className="label">Work</span>
        <h1 className={styles.heading}>Case Studies</h1>
        <p className={styles.intro}>
          Four projects. Each one started with a fragmented system and ended with
          something engineering could build from and users didn't have to fight against.
        </p>
      </header>

      <ul className={styles.grid} role="list">
        {caseStudies.map((study, i) => (
          <li key={study.id}>
            <CaseStudyCard study={study} index={i} />
          </li>
        ))}
      </ul>
    </main>
  );
}
