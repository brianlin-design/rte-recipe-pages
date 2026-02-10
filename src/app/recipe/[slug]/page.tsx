import Header from '@/components/Header/Header';
import RecipeHero from '@/components/RecipeHero/RecipeHero';
import ExpertQuote from '@/components/ExpertQuote/ExpertQuote';
import NutritionTabs from '@/components/NutritionTabs/NutritionTabs';
import PromoBanner from '@/components/PromoBanner/PromoBanner';
import CustomerReviews from '@/components/CustomerReviews/CustomerReviews';
import AppDownloadBanner from '@/components/AppDownloadBanner/AppDownloadBanner';
import RecipeCarousel from '@/components/RecipeCarousel/RecipeCarousel';
import Footer from '@/components/Footer/Footer';
import { mockRecipe } from '@/data/mockRecipe';

export default function RecipePage() {
  const recipe = mockRecipe;

  return (
    <>
      <Header />
      <main>
        <RecipeHero recipe={recipe} />
        <ExpertQuote quote={recipe.expertQuote} />
        <NutritionTabs
          nutrition={recipe.nutrition}
          ingredients={recipe.ingredients}
          heating={recipe.heatingInstructions}
        />
        <PromoBanner />
        <CustomerReviews reviews={recipe.reviews} />
        <AppDownloadBanner />
        <RecipeCarousel
          title="More Ready-to-Eat Meals"
          recipes={recipe.similarRecipes}
        />
        <RecipeCarousel
          title="Customer Favorites"
          recipes={recipe.customerFavorites}
        />
        <RecipeCarousel
          title="Trending This Week"
          recipes={recipe.trendingRecipes}
          showBrowseButton
        />
      </main>
      <Footer />
    </>
  );
}
