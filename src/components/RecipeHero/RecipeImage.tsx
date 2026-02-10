import styles from './RecipeImage.module.css';

interface RecipeImageProps {
  src: string;
  alt: string;
}

export default function RecipeImage({ src, alt }: RecipeImageProps) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.placeholder} aria-label={alt}>
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" opacity="0.3">
          <rect x="8" y="16" width="48" height="32" rx="4" stroke="#999" strokeWidth="2" />
          <circle cx="22" cy="28" r="4" stroke="#999" strokeWidth="2" />
          <path d="M8 40l12-8 8 6 12-10 16 12" stroke="#999" strokeWidth="2" fill="none" />
        </svg>
      </div>
    </div>
  );
}
