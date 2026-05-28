import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={styles.inner}>
        <p className={styles.name}>Nina Vital</p>
        <p className={styles.meta}>
          Lead Product Designer · Porto Alegre, Brazil ·{' '}
          <a href="mailto:hello@ninavital.com.br">hello@ninavital.com.br</a>
        </p>
      </div>
    </footer>
  );
}
