'use client';

import { useState } from 'react';
import { NutritionRow } from '@/types/recipe';
import NutritionTable from './NutritionTable';
import styles from './NutritionTabs.module.css';

interface NutritionTabsProps {
  nutrition: NutritionRow[];
  ingredients: string[];
  heating: string[];
}

const tabs = ['Full Nutrition', 'Ingredients', 'Heating'] as const;

export default function NutritionTabs({ nutrition, ingredients, heating }: NutritionTabsProps) {
  const [activeTab, setActiveTab] = useState<string>('Full Nutrition');

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.tabBar}>
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`${styles.tab} ${activeTab === tab ? styles.tabActive : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <div className={styles.tabContent}>
          {activeTab === 'Full Nutrition' && (
            <NutritionTable rows={nutrition} />
          )}
          {activeTab === 'Ingredients' && (
            <div className={styles.listContent}>
              <h3 className={styles.listTitle}>Ingredients</h3>
              <ul className={styles.list}>
                {ingredients.map((item, i) => (
                  <li key={i} className={styles.listItem}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {activeTab === 'Heating' && (
            <div className={styles.listContent}>
              <h3 className={styles.listTitle}>Heating Instructions</h3>
              <ol className={styles.orderedList}>
                {heating.map((step, i) => (
                  <li key={i} className={styles.listItem}>{step}</li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
