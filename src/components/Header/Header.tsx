import styles from './Header.module.css';

const navItemsLeft = ['Meal Plans', 'How It Works', 'Menu', 'Gift Cards', 'Nutrition Coaching'];
const navItemsRight = ['About Us', 'Sustainability', 'Customer Support', 'Sign In'];

interface HeaderProps {
  breadcrumbs?: { label: string; href?: string }[];
}

export default function Header({ breadcrumbs }: HeaderProps) {
  const defaultBreadcrumbs = [
    { label: 'Home', href: '/' },
    { label: 'Ready to Eat Meals', href: '/ready-to-eat' },
    { label: 'Smoky Gouda Chicken' },
  ];

  const crumbs = breadcrumbs ?? defaultBreadcrumbs;

  return (
    <header className={styles.header}>
      <nav className={styles.topNav}>
        <div className={styles.navContent}>
          <div className={styles.navLeft}>
            <a href="/" className={styles.logo} aria-label="Factor Home">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="4" fill="#009646" />
                <text x="8" y="23" fill="white" fontSize="20" fontWeight="700" fontFamily="sans-serif">f</text>
              </svg>
            </a>
            {navItemsLeft.map((item) => (
              <a key={item} href="#" className={styles.navItem}>
                {item}
              </a>
            ))}
          </div>
          <div className={styles.navRight}>
            {navItemsRight.map((item) => (
              <a key={item} href="#" className={styles.navItem}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <div className={styles.breadcrumbs}>
        <div className={styles.breadcrumbsContent}>
          {crumbs.map((crumb, i) => (
            <span key={i} className={styles.breadcrumbItem}>
              {i > 0 && <span className={styles.breadcrumbSep}>&gt;</span>}
              {crumb.href ? (
                <a href={crumb.href} className={styles.breadcrumbLink}>
                  {crumb.label}
                </a>
              ) : (
                <span className={styles.breadcrumbCurrent}>{crumb.label}</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
