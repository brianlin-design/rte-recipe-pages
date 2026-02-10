'use client';

import { useRef } from 'react';
import { RecipeCard as RecipeCardType } from '@/types/recipe';
import RecipeCardSmall from './RecipeCardSmall';
import IconButton from '@/components/ui/IconButton';
import Button from '@/components/ui/Button';
import styles from './RecipeCarousel.module.css';

interface RecipeCarouselProps {
  title: string;
  recipes: RecipeCardType[];
  showBrowseButton?: boolean;
}

export default function RecipeCarousel({ title, recipes, showBrowseButton }: RecipeCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 286; // card width + gap
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.heading}>{title}</h2>
        <div className={styles.carouselWrapper}>
          <IconButton direction="left" onClick={() => scroll('left')} />
          <div className={styles.carouselTrack} ref={scrollRef}>
            {recipes.map((recipe) => (
              <RecipeCardSmall key={recipe.slug} recipe={recipe} />
            ))}
          </div>
          <IconButton direction="right" onClick={() => scroll('right')} />
        </div>
        {showBrowseButton && (
          <div className={styles.browseRow}>
            <Button variant="primary" size="lg">Browse More</Button>
          </div>
        )}
      </div>
    </section>
  );
}
