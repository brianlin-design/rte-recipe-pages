import { RecipeCard } from '@/types/recipe';
import styles from './RecipeCardSmall.module.css';

interface RecipeCardSmallProps {
  recipe: RecipeCard;
}

export default function RecipeCardSmall({ recipe }: RecipeCardSmallProps) {
  return (
    <a href={`/recipe/${recipe.slug}`} className={styles.card}>
      <div className={styles.imagePlaceholder}>
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" opacity="0.3">
          <rect x="6" y="12" width="36" height="24" rx="3" stroke="#999" strokeWidth="1.5" />
          <circle cx="17" cy="21" r="3" stroke="#999" strokeWidth="1.5" />
          <path d="M6 30l9-6 6 4.5 9-7.5 12 9" stroke="#999" strokeWidth="1.5" fill="none" />
        </svg>
      </div>
      <div className={styles.copy}>
        <span className={styles.title}>{recipe.title}</span>
        <span className={styles.subtitle}>{recipe.subtitle}</span>
      </div>
    </a>
  );
}
