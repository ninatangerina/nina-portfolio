import styles from './Contact.module.css';

export default function Contact() {
  return (
    <main id="main-content" className="container section">
      <div className={styles.grid}>

        <header className={styles.header}>
          <span className="label">Contact</span>
          <h1 className={styles.heading}>Get in Touch</h1>
          <p className={styles.intro}>
            Whether you have a project in mind, want to talk systems design,
            or just want to say hello — send a message.
          </p>
          <a
            href="mailto:hello@ninavital.com.br"
            className={styles.cta}
            aria-label="Send Nina an email"
          >
            Send me a message
          </a>
        </header>

        <aside className={styles.details} aria-label="Contact details">
          <dl className={styles.detailList}>
            <div className={styles.detailRow}>
              <dt className="label">Location</dt>
              <dd>Porto Alegre, Rio Grande do Sul, Brazil</dd>
            </div>
            <div className={styles.detailRow}>
              <dt className="label">Email</dt>
              <dd>
                <a href="mailto:hello@ninavital.com.br">hello@ninavital.com.br</a>
              </dd>
            </div>
            <div className={styles.detailRow}>
              <dt className="label">Languages</dt>
              <dd>English and Portuguese (bilingual/native)</dd>
            </div>
          </dl>
        </aside>

      </div>
    </main>
  );
}
