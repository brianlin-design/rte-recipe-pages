import { Recipe } from '@/types/recipe';
import Tag from '@/components/ui/Tag';
import StarRating from '@/components/ui/StarRating';
import Button from '@/components/ui/Button';
import MacroCard from './MacroCard';
import styles from './RecipeDetails.module.css';

interface RecipeDetailsProps {
  recipe: Recipe;
}

export default function RecipeDetails({ recipe }: RecipeDetailsProps) {
  return (
    <div className={styles.details}>
      {/* Title */}
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>{recipe.title}</h1>
        <p className={styles.subtitle}>{recipe.subtitle}</p>
      </div>

      {/* Chef */}
      <div className={styles.chefRow}>
        <div className={styles.chefAvatar} />
        <div className={styles.chefInfo}>
          <span className={styles.chefLabel}>Created by:</span>
          <span className={styles.chefName}>{recipe.chef.name}</span>
        </div>
      </div>

      {/* Rating + Badge */}
      <div className={styles.statsRow}>
        <div className={styles.ratingBadgeRow}>
          <StarRating rating={recipe.rating} reviewCount={recipe.reviewCount} />
          <span className={styles.badge}>&#10003; {recipe.badge}</span>
        </div>
        <div className={styles.prepRow}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="8" cy="8" r="6.5" />
            <polyline points="8,4 8,8 11,10" />
          </svg>
          <span className={styles.prepTime}>{recipe.prepTime}</span>
          <span className={styles.prepDot}>•</span>
          <span className={styles.prepNote}>{recipe.prepNote}</span>
        </div>
      </div>

      {/* Tags */}
      <div className={styles.tagsRow}>
        {recipe.tags.map((tag) => (
          <Tag key={tag} label={tag} />
        ))}
      </div>

      {/* Macros */}
      <div className={styles.macrosRow}>
        <MacroCard icon="calories" value={String(recipe.macros.calories)} label="Calories" />
        <MacroCard icon="protein" value={recipe.macros.protein} label="Protein" />
        <MacroCard icon="carbs" value={recipe.macros.carbs} label="Carbs" />
      </div>

      {/* CTAs */}
      <div className={styles.ctaRow}>
        <Button variant="primary" size="lg">
          Get Freshness + Up to 15 Free Meals
        </Button>
        <Button variant="secondary" size="lg">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ marginRight: 8 }}>
            <path d="M2 6l6-4 6 4v7a1 1 0 01-1 1H3a1 1 0 01-1-1V6z" />
            <polyline points="2,6 8,2 14,6" />
          </svg>
          Share
        </Button>
      </div>
    </div>
  );
}
