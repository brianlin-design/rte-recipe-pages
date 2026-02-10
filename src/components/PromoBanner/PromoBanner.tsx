import Button from '@/components/ui/Button';
import styles from './PromoBanner.module.css';

export default function PromoBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.banner}>
          <div className={styles.textContent}>
            <h2 className={styles.heading}>Get all your meals delivered</h2>
            <p className={styles.subtitle}>
              Delicious and dietitian-approved to help reach your goals.
            </p>
            <Button variant="secondary" size="md">
              Check out our menu
            </Button>
          </div>
          <div className={styles.imageBlock}>
            <div className={styles.imagePlaceholder}>
              <span className={styles.placeholderText}>FACTOR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
