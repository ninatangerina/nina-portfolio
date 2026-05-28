import { NavLink } from 'react-router-dom';
import styles from './Nav.module.css';

const links = [
  { to: '/about',     label: 'About' },
  { to: '/work',      label: 'Work' },
  { to: '/skills',    label: 'Skills' },
  { to: '/resume',    label: 'Resume' },
  { to: '/community', label: 'Community' },
  { to: '/contact',   label: 'Contact' },
];

export default function Nav() {
  return (
    <header className={styles.header} role="banner">
      <nav className={styles.nav} aria-label="Main navigation">
        <NavLink to="/" className={styles.wordmark} aria-label="Nina Vital — home">
          Nina Vital
        </NavLink>
        <ul className={styles.list} role="list">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  [styles.link, isActive ? styles.active : ''].filter(Boolean).join(' ')
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
