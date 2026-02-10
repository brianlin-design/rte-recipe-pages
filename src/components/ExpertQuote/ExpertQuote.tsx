import { ExpertQuote as ExpertQuoteType } from '@/types/recipe';
import styles from './ExpertQuote.module.css';

interface ExpertQuoteProps {
  quote: ExpertQuoteType;
}

export default function ExpertQuote({ quote }: ExpertQuoteProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>What experts are saying</h2>
        <div className={styles.card}>
          <div className={styles.content}>
            <div className={styles.avatar}>
              <span className={styles.initials}>{quote.initials}</span>
            </div>
            <div className={styles.body}>
              <div className={styles.badgeRow}>
                <span className={styles.badge}>&#10003; {quote.badge}</span>
              </div>
              <p className={styles.quoteText}>{quote.quote}</p>
              <div className={styles.attribution}>
                <div className={styles.nameBlock}>
                  <span className={styles.name}>{quote.name}</span>
                  <span className={styles.title}>{quote.title}</span>
                </div>
                <a href="#" className={styles.bioLink}>
                  Know Bio &gt;
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.divider} />
      </div>
    </section>
  );
}
