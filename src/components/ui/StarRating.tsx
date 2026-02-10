import styles from './StarRating.module.css';

interface StarRatingProps {
  rating: number;
  reviewCount?: number;
}

export default function StarRating({ rating, reviewCount }: StarRatingProps) {
  return (
    <span className={styles.wrapper}>
      <svg className={styles.star} width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 1.333l1.88 3.81 4.207.612-3.044 2.967.719 4.19L8 10.847l-3.762 1.978.719-4.19L1.913 5.755l4.207-.613L8 1.333z" />
      </svg>
      <span className={styles.rating}>{rating}</span>
      {reviewCount !== undefined && (
        <span className={styles.count}>({reviewCount.toLocaleString()} reviews)</span>
      )}
    </span>
  );
}
