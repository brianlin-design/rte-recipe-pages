'use client';

import { useRef } from 'react';
import { ReviewSummary } from '@/types/recipe';
import ReviewCard from './ReviewCard';
import styles from './CustomerReviews.module.css';

interface CustomerReviewsProps {
  reviews: ReviewSummary;
}

export default function CustomerReviews({ reviews }: CustomerReviewsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>Customer reviews</h2>

        {/* Summary */}
        <div className={styles.summary}>
          <h3 className={styles.subheading}>Review summary</h3>
          <p className={styles.overall}>{reviews.overall}</p>
          <ul className={styles.keywords}>
            {reviews.keywords.map((kw, i) => {
              const colonIdx = kw.indexOf(':');
              const keyword = kw.slice(0, colonIdx);
              const description = kw.slice(colonIdx + 1);
              return (
                <li key={i} className={styles.keyword}>
                  <strong>{keyword}:</strong>{description}
                </li>
              );
            })}
          </ul>
          <div className={styles.helpful}>
            <span>Was this summary helpful?</span>
            <button className={styles.thumbBtn} aria-label="Helpful">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M5 14V7m0 0l2-5h1a2 2 0 012 2v2h3.5a1 1 0 01.97 1.24l-1.5 6A1 1 0 0112 14H5" />
              </svg>
            </button>
            <button className={styles.thumbBtn} aria-label="Not helpful">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ transform: 'rotate(180deg)' }}>
                <path d="M5 14V7m0 0l2-5h1a2 2 0 012 2v2h3.5a1 1 0 01.97 1.24l-1.5 6A1 1 0 0112 14H5" />
              </svg>
            </button>
          </div>
        </div>

        {/* Individual Reviews */}
        <h3 className={styles.subheading}>Reviews from our home cooks</h3>
        <div className={styles.reviewsScroll} ref={scrollRef}>
          {reviews.individualReviews.map((review, i) => (
            <ReviewCard key={i} review={review} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
