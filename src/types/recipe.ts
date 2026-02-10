export interface Recipe {
  slug: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  chef: { name: string; avatarUrl: string };
  rating: number;
  reviewCount: number;
  badge: string;
  prepTime: string;
  prepNote: string;
  tags: string[];
  macros: { calories: number; protein: string; carbs: string };
  nutrition: NutritionRow[];
  ingredients: string[];
  heatingInstructions: string[];
  expertQuote: ExpertQuote;
  reviews: ReviewSummary;
  similarRecipes: RecipeCard[];
  customerFavorites: RecipeCard[];
  trendingRecipes: RecipeCard[];
}

export interface NutritionRow {
  label: string;
  value: string;
}

export interface ExpertQuote {
  initials: string;
  badge: string;
  quote: string;
  name: string;
  title: string;
}

export interface ReviewSummary {
  overall: string;
  keywords: string[];
  individualReviews: Review[];
}

export interface Review {
  author: string;
  rating: number;
  date: string;
  text: string;
  avatarUrl?: string;
}

export interface RecipeCard {
  slug: string;
  title: string;
  subtitle: string;
  imageUrl: string;
}
