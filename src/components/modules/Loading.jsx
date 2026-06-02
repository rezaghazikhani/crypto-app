// src/components/modules/Loading.jsx
import { useState, useEffect } from "react";
import styles from "./Loading.module.css";

function Loading({
  type = "spinner", // spinner, pulse, skeleton, wave, crypto
  fullScreen = true,
  message = "در حال بارگذاری...",
  subMessage = "لطفاً چند لحظه صبر کنید",
  darkMode = true,
}) {
  const [dots, setDots] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (type === "progress") {
      const timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(timer);
    }
  }, [type]);

  const renderLoading = () => {
    switch (type) {
      case "spinner":
        return (
          <div className={styles.spinnerContainer}>
            <div className={styles.spinner}>
              <div className={styles.spinnerRing}></div>
              <div className={styles.spinnerRing}></div>
              <div className={styles.spinnerRing}></div>
              <div className={styles.spinnerCore}></div>
            </div>
          </div>
        );

      case "pulse":
        return (
          <div className={styles.pulseContainer}>
            <div className={styles.pulseCircle}></div>
            <div className={styles.pulseCircle}></div>
            <div className={styles.pulseCircle}></div>
          </div>
        );

      case "skeleton":
        return (
          <div className={styles.skeletonContainer}>
            <div className={styles.skeletonHeader}>
              <div className={styles.skeletonAvatar}></div>
              <div className={styles.skeletonTitle}></div>
            </div>
            <div className={styles.skeletonContent}>
              <div className={styles.skeletonLine}></div>
              <div className={styles.skeletonLine}></div>
              <div className={styles.skeletonLineShort}></div>
            </div>
            <div className={styles.skeletonCards}>
              <div className={styles.skeletonCard}></div>
              <div className={styles.skeletonCard}></div>
              <div className={styles.skeletonCard}></div>
              <div className={styles.skeletonCard}></div>
            </div>
          </div>
        );

      case "wave":
        return (
          <div className={styles.waveContainer}>
            <div className={styles.wave}></div>
            <div className={styles.wave}></div>
            <div className={styles.wave}></div>
            <div className={styles.wave}></div>
            <div className={styles.wave}></div>
          </div>
        );

      case "crypto":
        return (
          <div className={styles.cryptoContainer}>
            <div className={styles.cryptoCoin}>
              <div className={styles.cryptoInner}>
                <span className={styles.cryptoIcon}>₿</span>
              </div>
            </div>
            <div className={styles.cryptoCoin2}>
              <div className={styles.cryptoInner}>
                <span className={styles.cryptoIcon}>Ξ</span>
              </div>
            </div>
            <div className={styles.cryptoCoin3}>
              <div className={styles.cryptoInner}>
                <span className={styles.cryptoIcon}>Ł</span>
              </div>
            </div>
          </div>
        );

      case "progress":
        return (
          <div className={styles.progressContainer}>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${progress}%` }}
              >
                <div className={styles.progressGlow}></div>
              </div>
            </div>
            <div className={styles.progressText}>{progress}%</div>
          </div>
        );

      default:
        return (
          <div className={styles.spinnerContainer}>
            <div className={styles.spinner}>
              <div className={styles.spinnerRing}></div>
            </div>
          </div>
        );
    }
  };

  const loadingContent = (
    <div
      className={`${styles.loading} ${darkMode ? styles.dark : styles.light} ${fullScreen ? styles.fullScreen : ""}`}
    >
      <div className={styles.content}>
        {renderLoading()}

        <div className={styles.textContainer}>
          <p className={styles.message}>
            {message}
            <span className={styles.dots}>{dots}</span>
          </p>
          {subMessage && <p className={styles.subMessage}>{subMessage}</p>}
        </div>

        <div className={styles.tips}>
          <span className={styles.tipIcon}>💡</span>
          <span className={styles.tipText}>
            {tips[Math.floor(Math.random() * tips.length)]}
          </span>
        </div>
      </div>
    </div>
  );

  if (fullScreen) {
    return loadingContent;
  }

  return loadingContent;
}

// تلمیحات جالب برای لودینگ
const tips = [
  "بازار رمزارزها ۲۴/۷ فعال است",
  "بیت‌کوین اولین رمزارز جهان است",
  "تتر محبوب‌ترین استیبل‌کوین است",
  "اتریوم قراردادهای هوشمند را ممکن کرد",
  "همیشه قبل از سرمایه‌گذاری تحقیق کنید",
  "کیف پول سخت‌افزاری امن‌تر است",
  "هرگز کلید خصوصی خود را به کسی ندهید",
];

// لودینگ مخصوص جدول
export function TableLoading({ darkMode = true }) {
  return (
    <div
      className={`${styles.tableLoading} ${darkMode ? styles.dark : styles.light}`}
    >
      <Loading
        type="crypto"
        fullScreen={false}
        message="در حال دریافت اطلاعات بازار"
        subMessage="در حال اتصال به API کوین‌گکو..."
        darkMode={darkMode}
      />
    </div>
  );
}

// لودینگ کوچک برای دکمه‌ها
export function SmallSpinner({ darkMode = false, size = "small" }) {
  return (
    <div className={`${styles.smallSpinner} ${styles[size]}`}>
      <div className={styles.smallSpinnerCircle}></div>
    </div>
  );
}

// لودینگ اسکلتون برای لیست
export function SkeletonList({ count = 5, darkMode = false }) {
  return (
    <div className={styles.skeletonList}>
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className={`${styles.skeletonItem} ${darkMode ? styles.dark : ""}`}
        >
          <div className={styles.skeletonAvatarSmall}></div>
          <div className={styles.skeletonTextLine}></div>
          <div className={styles.skeletonTextLineShort}></div>
        </div>
      ))}
    </div>
  );
}

export default Loading;
