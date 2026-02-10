import { Review } from '@/types/recipe';
import styles from './ReviewCard.module.css';

interface ReviewCardProps {
  review: Review;
  index: number;
}

const accentColors = ['#009646', '#d32f2f', '#f57c00', '#009646'];

export default function ReviewCard({ review, index }: ReviewCardProps) {
  const color = accentColors[index % accentColors.length];
  const initial = review.author.charAt(0).toUpperCase();

  return (
    <div className={styles.card}>
      <div className={styles.topBorder} style={{ backgroundColor: color }} />
      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.avatar} style={{ backgroundColor: color }}>
            <span className={styles.initial}>{initial}</span>
          </div>
          <div className={styles.meta}>
            <span className={styles.author}>{review.author}</span>
            <div className={styles.ratingDate}>
              <span className={styles.stars}>
                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
              </span>
              <span className={styles.date}>{review.date}</span>
            </div>
          </div>
        </div>
        <p className={styles.text}>{review.text}</p>
      </div>
    </div>
  );
}
