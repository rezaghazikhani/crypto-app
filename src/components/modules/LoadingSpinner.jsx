// src/components/modules/LoadingSpinner.jsx
import { useState, useEffect } from "react";
import styles from "./LoadingSpinner.module.css";

function LoadingSpinner({ 
  message = "در حال بارگذاری داده‌ها...", 
  subMessage = "لطفاً چند لحظه صبر کنید",
  size = "md",
  fullScreen = false,
  darkMode = true
}) {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".");
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const sizes = {
    sm: {
      spinner: "h-8 w-8",
      dot: "h-4 w-4",
      text: "text-base",
      subtext: "text-xs"
    },
    md: {
      spinner: "h-12 w-12",
      dot: "h-6 w-6",
      text: "text-lg",
      subtext: "text-sm"
    },
    lg: {
      spinner: "h-16 w-16",
      dot: "h-8 w-8",
      text: "text-xl",
      subtext: "text-base"
    }
  };

  const currentSize = sizes[size];

  const spinnerContent = (
    <div className={`${styles.container} ${darkMode ? styles.dark : styles.light} ${fullScreen ? styles.fullScreen : ''}`}>
      <div className={styles.content}>
        <div className={styles.spinnerWrapper}>
          <div 
            className={`${styles.spinner} ${currentSize.spinner}`}
            style={{
              borderTopColor: darkMode ? '#3b82f6' : '#3b82f6',
              borderBottomColor: darkMode ? '#8b5cf6' : '#8b5cf6'
            }}
          ></div>
          <div className={styles.spinnerInner}>
            <div 
              className={`${styles.spinnerDot} ${currentSize.dot}`}
              style={{ backgroundColor: darkMode ? '#3b82f6' : '#3b82f6' }}
            ></div>
          </div>
        </div>

        <div className={styles.textContainer}>
          <p className={`${styles.loadingText} ${currentSize.text} ${darkMode ? styles.dark : styles.light}`}>
            {message}
            <span className={styles.dots}>{dots}</span>
          </p>
          {subMessage && (
            <p className={`${styles.loadingSubtext} ${currentSize.subtext} ${darkMode ? styles.dark : styles.light}`}>
              {subMessage}
            </p>
          )}
        </div>

        <div className={styles.progressBar}>
          <div className={styles.progressFill}></div>
        </div>
      </div>
    </div>
  );

  if (fullScreen) {
    return spinnerContent;
  }

  return spinnerContent;
}

export function TableLoading({ darkMode = true }) {
  return (
    <div className={`${styles.tableLoading} ${darkMode ? styles.dark : styles.light}`}>
      <LoadingSpinner 
        message="در حال دریافت اطلاعات بازار"
        subMessage="در حال اتصال به API..."
        size="md"
        darkMode={darkMode}
      />
    </div>
  );
}

export function SmallSpinner({ darkMode = true, size = "sm" }) {
  const sizeClass = size === "sm" ? "w-4 h-4" : "w-6 h-6";
  return (
    <div className={`${styles.smallSpinner} ${sizeClass}`}>
      <div className={`${styles.smallSpinnerCircle} ${darkMode ? styles.dark : styles.light}`}></div>
    </div>
  );
}

export function SkeletonRows({ count = 5, darkMode = true }) {
  return (
    <div className={styles.skeletonContainer}>
      {[...Array(count)].map((_, index) => (
        <div key={index} className={`${styles.skeletonRow} ${darkMode ? styles.dark : styles.light}`}>
          <div className={`${styles.skeletonCell} ${styles.skeletonRank}`}></div>
          <div className={`${styles.skeletonCell} ${styles.skeletonCoin}`}>
            <div className={`${styles.skeletonImage}`}></div>
            <div className={styles.skeletonText}>
              <div className={`${styles.skeletonLine} ${styles.skeletonName}`}></div>
              <div className={`${styles.skeletonLine} ${styles.skeletonSymbol}`}></div>
            </div>
          </div>
          <div className={`${styles.skeletonCell} ${styles.skeletonPrice}`}></div>
          <div className={`${styles.skeletonCell} ${styles.skeletonChange}`}></div>
          <div className={`${styles.skeletonCell} ${styles.skeletonVolume}`}></div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSpinner;