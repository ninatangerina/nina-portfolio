import { Link } from 'react-router-dom';
import type { CaseStudy } from '../data/caseStudies';
import styles from './CaseStudyCard.module.css';

interface Props {
  study: CaseStudy;
  index: number;
}

export default function CaseStudyCard({ study, index }: Props) {
  return (
    <article className={styles.card}>
      <Link to={`/work/${study.slug}`} className={styles.link} aria-label={`Read case study: ${study.title}`}>
        <div className={styles.imageWrap}>
          {/* PLACEHOLDER: replace with final asset */}
          <img
            src={study.image}
            alt={study.imageAlt}
            loading="lazy"
            className={styles.image}
          />
          <span className={styles.index} aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <div className={styles.body}>
          <ul className={styles.tags} aria-label="Tags">
            {study.tags.slice(0, 3).map((t) => (
              <li key={t} className={styles.tag}>{t}</li>
            ))}
          </ul>
          <h3 className={styles.title}>{study.title}</h3>
          <p className={styles.subtitle}>{study.subtitle}</p>
          <span className={styles.cta} aria-hidden="true">Read case study →</span>
        </div>
      </Link>
    </article>
  );
}
