import { Link } from 'react-router-dom';
import CapabilityCard from '../components/CapabilityCard';
import styles from './Home.module.css';

export default function Home() {
  return (
    <main id="main-content">
      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className={styles.hero} aria-label="Introduction">
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <p className={['label', styles.heroEyebrow, 'reveal reveal-1'].join(' ')}>
              Lead Product Designer · Porto Alegre, Brazil
            </p>
            <h1 className={[styles.heroHeadline, 'reveal reveal-2'].join(' ')}>
              I design the systems behind the screen — making complex,
              high-stakes digital products usable, consistent, and worth building.
            </h1>
            <p className={[styles.heroSub, 'reveal reveal-3'].join(' ')}>
              She's the designer who reads the system before touching the screen.
            </p>
            <div className={[styles.heroCtas, 'reveal reveal-4'].join(' ')}>
              <Link to="/contact" className={styles.ctaPrimary}>
                Contact
              </Link>
              <Link to="/work" className={styles.ctaSecondary}>
                View Work
              </Link>
            </div>
          </div>

          <div className={[styles.heroImageWrap, 'reveal reveal-5'].join(' ')}>
            {/* PLACEHOLDER: replace with final asset */}
            <img
              src="https://source.unsplash.com/1600x900/?design,workspace"
              alt="A designer's workspace — structured, intentional"
              loading="eager"
              className={styles.heroImage}
            />
          </div>
        </div>
      </section>

      {/* ─── Capability Spec Card ─────────────────────────── */}
      <section className={styles.capSection} aria-label="Capability overview">
        <div className="container">
          <CapabilityCard />
        </div>
      </section>
    </main>
  );
}
