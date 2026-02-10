import styles from './Footer.module.css';

const columns = [
  {
    title: 'Get to Know Us',
    links: ['About Us', 'Careers', 'Blog', 'Press'],
  },
  {
    title: 'Menu Types',
    links: ['Meal Kits', 'Ready to Eat', 'Snacks', 'Smoothies'],
  },
  {
    title: 'Help',
    links: ['Customer Support', 'FAQs', 'Contact Us'],
  },
  {
    title: 'More',
    links: ['Gift Cards', 'Refer a Friend', 'Student Discount'],
  },
];

const socialIcons = [
  { label: 'Facebook', letter: 'f' },
  { label: 'Instagram', letter: 'I' },
  { label: 'Twitter', letter: 'X' },
  { label: 'Pinterest', letter: 'P' },
  { label: 'YouTube', letter: 'Y' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topRow}>
          {/* Brand column */}
          <div className={styles.brandCol}>
            <a href="/" className={styles.logo} aria-label="Factor Home">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="4" fill="#009646" />
                <text x="8" y="23" fill="white" fontSize="20" fontWeight="700" fontFamily="sans-serif">f</text>
              </svg>
            </a>
            <div className={styles.storeButtons}>
              <a href="#" className={styles.storeBtn}>App Store</a>
              <a href="#" className={styles.storeBtn}>Google Play</a>
            </div>
            <div className={styles.social}>
              {socialIcons.map((s) => (
                <a key={s.label} href="#" className={styles.socialIcon} aria-label={s.label}>
                  {s.letter}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title} className={styles.linkCol}>
              <h4 className={styles.colTitle}>{col.title}</h4>
              <ul className={styles.linkList}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className={styles.link}>{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.bottomLinks}>
            <a href="#">Terms of Use</a>
            <span className={styles.sep}>|</span>
            <a href="#">Privacy</a>
            <span className={styles.sep}>|</span>
            <a href="#">Do Not Sell</a>
            <span className={styles.sep}>|</span>
            <a href="#">Sitemap</a>
          </div>
          <span className={styles.copyright}>&copy; 2024 Factor75, LLC</span>
        </div>
      </div>
    </footer>
  );
}
