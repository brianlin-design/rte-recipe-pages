import { Recipe } from '@/types/recipe';
import RecipeImage from './RecipeImage';
import RecipeDetails from './RecipeDetails';
import styles from './RecipeHero.module.css';

interface RecipeHeroProps {
  recipe: Recipe;
}

export default function RecipeHero({ recipe }: RecipeHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <RecipeImage src={recipe.imageUrl} alt={recipe.title} />
        <RecipeDetails recipe={recipe} />
      </div>
    </section>
  );
}
