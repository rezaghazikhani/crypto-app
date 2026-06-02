// src/components/modules/CoinChart.jsx
import { useState, useEffect } from "react";
import styles from "./CoinChart.module.css";

function CoinChart({ coin, onClose, darkMode }) {
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState(null);
  const [timeframe, setTimeframe] = useState("7");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (coin) {
      fetchChartData();
    }
  }, [coin, timeframe]);

  const fetchChartData = async () => {
    setLoading(true);
    setError(null);
    try {
      const daysMap = {
        1: 1,
        7: 7,
        30: 30,
        90: 90,
        365: 365,
      };

      const response = await fetch(
        `https://api.coingecko.com/api/v3/coins/${coin.id}/market_chart?vs_currency=usd&days=${daysMap[timeframe]}`,
      );

      if (!response.ok) {
        throw new Error("خطا در دریافت اطلاعات");
      }

      const data = await response.json();
      setChartData(data.prices);
    } catch (error) {
      console.error("Error fetching chart:", error);
      setError("خطا در دریافت چارت. لطفاً دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    if (timeframe === "1") {
      return date.toLocaleTimeString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
      });
    }
    return date.toLocaleDateString("fa-IR");
  };

  // محاسبه حداقل و حداکثر قیمت برای چارت
  const getChartStats = () => {
    if (!chartData || chartData.length === 0)
      return { min: 0, max: 0, start: 0, end: 0 };
    const prices = chartData.map((d) => d[1]);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
      start: prices[0],
      end: prices[prices.length - 1],
    };
  };

  const stats = getChartStats();
  const isPositive = stats.end >= stats.start;
  const chartColor = isPositive ? "#10b981" : "#ef4444";

  // رندر چارت با SVG
  const renderChart = () => {
    if (!chartData || chartData.length === 0) return null;

    const width = 100;
    const height = 60;
    const prices = chartData.map((d) => d[1]);
    const minPrice = stats.min;
    const maxPrice = stats.max;
    const range = maxPrice - minPrice;

    // محاسبه نقاط برای SVG
    const points = prices
      .map((price, i) => {
        const x = (i / (prices.length - 1)) * 100;
        const y = 60 - ((price - minPrice) / range) * 60;
        return `${x},${y}`;
      })
      .join(" ");

    return (
      <svg
        viewBox="0 0 100 60"
        preserveAspectRatio="none"
        className={styles.chartSvg}
      >
        <polyline
          points={points}
          fill="none"
          stroke={chartColor}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* گرادیانت زیر خط */}
        <defs>
          <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={chartColor} stopOpacity="0.3" />
            <stop offset="100%" stopColor={chartColor} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={`0,60 ${points} 100,60`} fill="url(#gradient)" />
      </svg>
    );
  };

  if (!coin) return null;

  return (
    <div
      className={`${styles.overlay} ${darkMode ? styles.dark : styles.light}`}
      onClick={onClose}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✕
        </button>

        {/* هدر مودال */}
        <div className={styles.modalHeader}>
          <img src={coin.image} alt={coin.name} className={styles.coinImage} />
          <div className={styles.coinTitle}>
            <h2 className={styles.coinName}>{coin.name}</h2>
            <p className={styles.coinSymbol}>{coin.symbol.toUpperCase()}</p>
          </div>
          <div className={styles.currentPrice}>
            <span className={styles.priceLabel}>قیمت لحظه‌ای</span>
            <span className={styles.priceValue}>
              ${formatPrice(coin.current_price)}
            </span>
            <span
              className={`${styles.priceChange} ${coin.price_change_percentage_24h >= 0 ? styles.positive : styles.negative}`}
            >
              {coin.price_change_percentage_24h >= 0 ? "▲" : "▼"}
              {Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
            </span>
          </div>
        </div>

        {/* بازه زمانی */}
        <div className={styles.timeframeButtons}>
          {[
            { value: "1", label: "۲۴ ساعت" },
            { value: "7", label: "۷ روز" },
            { value: "30", label: "۳۰ روز" },
            { value: "90", label: "۹۰ روز" },
            { value: "365", label: "۱ سال" },
          ].map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`${styles.timeframeBtn} ${timeframe === tf.value ? styles.active : ""}`}
            >
              {tf.label}
            </button>
          ))}
        </div>

        {/* چارت */}
        <div className={styles.chartWrapper}>
          {loading ? (
            <div className={styles.chartLoading}>
              <div className={styles.spinner}></div>
              <p>در حال بارگذاری چارت...</p>
            </div>
          ) : error ? (
            <div className={styles.chartError}>
              <span>⚠️</span>
              <p>{error}</p>
              <button onClick={fetchChartData} className={styles.retryBtn}>
                تلاش مجدد
              </button>
            </div>
          ) : (
            <>
              <div className={styles.chartStats}>
                <div>
                  <span className={styles.statLabelLow}>کمترین</span>
                  <span className={styles.statValueLow}>
                    ${formatPrice(stats.min)}
                  </span>
                </div>
                <div>
                  <span className={styles.statLabelHigh}>بیشترین</span>
                  <span className={styles.statValueHigh}>
                    ${formatPrice(stats.max)}
                  </span>
                </div>
              </div>
              <div className={styles.chartContainer}>{renderChart()}</div>
              <div className={styles.chartChange}>
                <span className={styles.changeLabel}>تغییر در این بازه:</span>
                <span
                  className={`${styles.changeValue} ${isPositive ? styles.positive : styles.negative}`}
                >
                  {isPositive ? "▲" : "▼"}
                  {(((stats.end - stats.start) / stats.start) * 100).toFixed(2)}
                  %
                </span>
              </div>
            </>
          )}
        </div>

        {/* اطلاعات اضافی */}
        <div className={styles.coinInfo}>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>🏆 رتبه بازار:</span>
            <span className={styles.infoValue}>#{coin.market_cap_rank}</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>💰 حجم معاملات (۲۴h):</span>
            <span className={styles.infoValue}>
              ${formatPrice(coin.total_volume)}
            </span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>📈 بیشترین قیمت (۲۴h):</span>
            <span className={styles.infoValue}>
              ${formatPrice(coin.high_24h)}
            </span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>📉 کمترین قیمت (۲۴h):</span>
            <span className={styles.infoValue}>
              ${formatPrice(coin.low_24h)}
            </span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.infoLabel}>🔄 ارزش بازار:</span>
            <span className={styles.infoValue}>
              ${formatPrice(coin.market_cap)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoinChart;
