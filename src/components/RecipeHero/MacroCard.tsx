import styles from './MacroCard.module.css';

interface MacroCardProps {
  icon: 'calories' | 'protein' | 'carbs';
  value: string;
  label: string;
}

const icons: Record<string, React.ReactNode> = {
  calories: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 1C5.5 3.5 4 6 4 8.5 4 11.5 5.8 14 8 14s4-2.5 4-5.5C12 6 10.5 3.5 8 1zm0 11c-1 0-2-1.2-2-3 0-1.5.8-3 2-4.5 1.2 1.5 2 3 2 4.5 0 1.8-1 3-2 3z" />
    </svg>
  ),
  protein: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M11 2c-1.5 0-2.5 1-3 2-.5-1-1.5-2-3-2C3.3 2 2 3.8 2 6c0 3 3 5 6 8 3-3 6-5 6-8 0-2.2-1.3-4-3-4z" />
    </svg>
  ),
  carbs: (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M4 2C2.9 2 2 2.9 2 4v8c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2H4zm1 3h6v2H5V5zm0 4h6v2H5V9z" />
    </svg>
  ),
};

export default function MacroCard({ icon, value, label }: MacroCardProps) {
  return (
    <div className={styles.card}>
      <span className={styles.icon}>{icons[icon]}</span>
      <span className={styles.value}>{value}</span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
