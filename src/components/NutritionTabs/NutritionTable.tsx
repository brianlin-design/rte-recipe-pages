import { NutritionRow } from '@/types/recipe';
import styles from './NutritionTable.module.css';

interface NutritionTableProps {
  rows: NutritionRow[];
}

export default function NutritionTable({ rows }: NutritionTableProps) {
  return (
    <div className={styles.table}>
      <h3 className={styles.title}>Nutrition Facts</h3>
      <div className={styles.rows}>
        {rows.map((row, i) => (
          <div key={i} className={styles.row}>
            <span className={styles.label}>{row.label}</span>
            <span className={styles.value}>{row.value}</span>
          </div>
        ))}
      </div>
      <p className={styles.disclaimer}>
        * Percent Daily Values are based on a 2,000 calorie diet.
      </p>
    </div>
  );
}
