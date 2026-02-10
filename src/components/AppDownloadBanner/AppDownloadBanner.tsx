import styles from './AppDownloadBanner.module.css';

export default function AppDownloadBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.banner}>
          <div className={styles.textContent}>
            <h2 className={styles.heading}>Get more from Factor for FREE</h2>
            <p className={styles.subtitle}>
              Download the Factor app to access your very own exclusive cookbook.
            </p>
          </div>
          <div className={styles.stores}>
            <a href="#" className={styles.storeButton}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <path d="M14.5 10c0-2.2-1.8-4-4-4-.4 0-.7 0-1 .1C10.3 4.3 11.6 3 13 3c.3 0 .5 0 .8.1-.3-.7-1-1.1-1.8-1.1-1 0-1.9.6-2.3 1.5C9.1 2.6 8.2 2 7 2c-1 0-1.8.5-2.3 1.3.3-.1.6-.3 1-.3 1.1 0 2 .9 2 2v.2c-.3-.1-.6-.2-1-.2-2.2 0-4 1.8-4 4s1.8 4 4 4c1 0 2-.4 2.7-1 .7.6 1.6 1 2.6 1 2.2 0 4-1.8 4-4h-1.5z" />
              </svg>
              App Store
            </a>
            <a href="#" className={styles.storeButton}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
                <path d="M3 3.5v13l7-6.5L3 3.5zm8.5 5.5L14 6.5 5 1.5l6.5 7.5zm0 2L5 18.5l9-5L11.5 11zm3-1l2.5-1.5L16.5 7l-2 3z" />
              </svg>
              Google Play
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
