// src/components/modules/StatsCards.jsx
import styles from "./StatsCards.module.css";

function StatsCards({ 
  totalCoins = 0,
  currentPageItems = 0,
  totalPages = 0,
  currentPage = 1,
  darkMode = false 
}) {
  
  const stats = [
    {
      id: 1,
      title: "کل ارزها",
      value: totalCoins.toLocaleString(),
      icon: "🪙",
      iconColor: "#3b82f6"
    },
    {
      id: 2,
      title: "نمایش در صفحه",
      value: currentPageItems.toLocaleString(),
      icon: "📄",
      iconColor: "#8b5cf6"
    },
    {
      id: 3,
      title: "صفحات",
      value: totalPages.toLocaleString(),
      icon: "📖",
      iconColor: "#10b981"
    },
    {
      id: 4,
      title: "صفحه فعلی",
      value: currentPage.toLocaleString(),
      icon: "📍",
      iconColor: "#f59e0b"
    }
  ];

  return (
    <div className={`${styles.statsGrid} ${darkMode ? styles.dark : styles.light}`}>
      {stats.map((stat) => (
        <div key={stat.id} className={styles.statCard}>
          <div className={styles.statCardContent}>
            <div className={styles.statInfo}>
              <p className={styles.statTitle}>{stat.title}</p>
              <p className={styles.statValue}>{stat.value}</p>
            </div>
            <div 
              className={styles.statIconWrapper}
              style={{ backgroundColor: `${stat.iconColor}15` }}
            >
              <span className={styles.statIcon}>{stat.icon}</span>
            </div>
          </div>
          <div 
            className={styles.statProgress}
            style={{ 
              width: `${stat.id === 3 ? (currentPage / totalPages) * 100 : 100}%`,
              backgroundColor: stat.iconColor 
            }}
          ></div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;