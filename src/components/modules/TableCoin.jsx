// src/components/modules/TableCoin.jsx
import { useState, useEffect } from "react";
import styles from "./TableCoin.module.css";
import Header from "./Header";
import CoinChart from "./CoinChart";

// مسیر عکس‌ها
import chartDown from "../../assets/chart-down.svg";
import chartUp from "../../assets/chat-up.svg";

function TableCoin({ coins, currentPage, totalPages, onPageChange }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCoin, setSelectedCoin] = useState(null);
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = localStorage.getItem("darkMode");
    return savedMode !== null ? savedMode === "true" : true;
  });

  const openChart = (coin) => {
    setSelectedCoin(coin);
  };

  const closeChart = () => {
    setSelectedCoin(null);
  };

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // فیلتر سمت کلاینت
  const filteredCoins = coins?.filter(
    (coin) =>
      coin.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // فرمت اعداد
  const formatNumber = (num) => {
    if (!num && num !== 0) return "-";
    return num.toLocaleString("en-US");
  };

  const formatVolume = (num) => {
    if (!num) return "-";
    if (num >= 1e9) return (num / 1e9).toFixed(2) + "B";
    if (num >= 1e6) return (num / 1e6).toFixed(2) + "M";
    return formatNumber(num);
  };

  const goToPage = (page) => {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!coins || coins.length === 0) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner}></div>
        <p>در حال بارگذاری...</p>
      </div>
    );
  }

  return (
    <div
      className={`${styles.container} ${darkMode ? styles.dark : styles.light}`}
    >
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={styles.darkModeBtn}
      >
        {darkMode ? "☀️" : "🌙"}
      </button>

      <div className={styles.wrapper}>
        <Header darkMode={darkMode} />

        {/* باکس سرچ */}
        <div className={styles.searchWrapper}>
          <div className={styles.searchContainer}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="جستجوی ارزهای دیجیتال..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={styles.searchInput}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className={styles.clearBtn}
              >
                ✕
              </button>
            )}
          </div>
          {searchTerm && (
            <div className={styles.searchResult}>
              {filteredCoins.length} نتیجه پیدا شد
            </div>
          )}
        </div>

        {/* کارت‌های آمار */}
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>🪙</span>
            <div>
              <div className={styles.statLabel}>کل ارزها</div>
              <div className={styles.statValue}>{filteredCoins.length}</div>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>📄</span>
            <div>
              <div className={styles.statLabel}>نمایش در صفحه</div>
              <div className={styles.statValue}>{filteredCoins.length}</div>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>📖</span>
            <div>
              <div className={styles.statLabel}>صفحات</div>
              <div className={styles.statValue}>{totalPages}</div>
            </div>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statIcon}>📍</span>
            <div>
              <div className={styles.statLabel}>صفحه فعلی</div>
              <div className={styles.statValue}>{currentPage}</div>
            </div>
          </div>
        </div>

        {/* جدول */}
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr className={styles.tableHeader}>
                <th className={styles.thRank}>#</th>
                <th className={styles.thCoin}>نام ارز</th>
                <th className={styles.thPrice}>قیمت (USD)</th>
                <th className={styles.thChange}>تغییر ۲۴ ساعت</th>
                <th className={styles.thVolume}>حجم کل</th>
              </tr>
            </thead>
            <tbody>
              {filteredCoins.map((coin, index) => (
                <tr
                  key={coin.id}
                  className={styles.tableRow}
                  onClick={() => openChart(coin)}
                  style={{ cursor: "pointer" }}
                >
                  <td className={styles.tdRank}>
                    <span className={styles.rankBadge}>{index + 1}</span>
                  </td>
                  <td className={styles.tdCoin}>
                    <div className={styles.coinInfo}>
                      <img
                        src={coin.image}
                        alt={coin.name}
                        className={styles.coinImg}
                        onError={(e) => {
                          e.target.src =
                            "https://assets.coingecko.com/coins/images/1/large/bitcoin.png";
                        }}
                      />
                      <div>
                        <div className={styles.coinName}>{coin.name}</div>
                        <div className={styles.coinSymbol}>
                          {coin.symbol.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className={styles.tdPrice}>
                    <span className={styles.price}>
                      ${formatNumber(coin.current_price)}
                    </span>
                  </td>
                  <td className={styles.tdChange}>
                    <span
                      className={`${styles.change} ${coin.price_change_percentage_24h >= 0 ? styles.up : styles.down}`}
                    >
                      <img
                        src={
                          coin.price_change_percentage_24h >= 0
                            ? chartUp
                            : chartDown
                        }
                        alt={
                          coin.price_change_percentage_24h >= 0 ? "up" : "down"
                        }
                        className={styles.changeIcon}
                        onError={(e) => {
                          e.target.style.display = "none";
                          if (e.target.nextSibling) {
                            e.target.nextSibling.style.display = "inline";
                          }
                        }}
                      />
                      <span style={{ display: "none" }}>
                        {coin.price_change_percentage_24h >= 0 ? "📈" : "📉"}
                      </span>
                      {Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
                    </span>
                  </td>
                  <td className={styles.tdVolume}>
                    <span className={styles.volume}>
                      ${formatVolume(coin.total_volume)}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredCoins.length === 0 && (
                <tr>
                  <td colSpan="5" className={styles.noResult}>
                    <div>
                      <span>🔍</span>
                      <p>نتیجه‌ای یافت نشد</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              onClick={() => goToPage(1)}
              disabled={currentPage === 1}
              className={styles.pageBtn}
            >
              ⏮ اولین
            </button>
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={styles.pageBtn}
            >
              ◀ قبلی
            </button>

            <div className={styles.pageNumbers}>
              {(() => {
                const pages = [];
                const maxVisible = 5;
                if (totalPages <= maxVisible) {
                  for (let i = 1; i <= totalPages; i++) pages.push(i);
                } else {
                  if (currentPage <= 3) {
                    for (let i = 1; i <= 4; i++) pages.push(i);
                    pages.push("...");
                    pages.push(totalPages);
                  } else if (currentPage >= totalPages - 2) {
                    pages.push(1);
                    pages.push("...");
                    for (let i = totalPages - 3; i <= totalPages; i++)
                      pages.push(i);
                  } else {
                    pages.push(1);
                    pages.push("...");
                    for (let i = currentPage - 1; i <= currentPage + 1; i++)
                      pages.push(i);
                    pages.push("...");
                    pages.push(totalPages);
                  }
                }
                return pages.map((page, idx) =>
                  page === "..." ? (
                    <span key={idx} className={styles.dots}>
                      ...
                    </span>
                  ) : (
                    <button
                      key={idx}
                      onClick={() => goToPage(page)}
                      className={`${styles.pageNum} ${currentPage === page ? styles.activePage : ""}`}
                    >
                      {page}
                    </button>
                  ),
                );
              })()}
            </div>

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className={styles.pageBtn}
            >
              بعدی ▶
            </button>
            <button
              onClick={() => goToPage(totalPages)}
              disabled={currentPage === totalPages}
              className={styles.pageBtn}
            >
              آخرین ⏭
            </button>
          </div>
        )}

        {/* فوتر */}
        <div className={styles.footer}>
          نمایش ۱ تا {filteredCoins.length} از {filteredCoins.length} ارز
        </div>
      </div>

      {/* مودال چارت */}
      {selectedCoin && (
        <CoinChart
          coin={selectedCoin}
          onClose={closeChart}
          darkMode={darkMode}
        />
      )}
    </div>
  );
}

export default TableCoin;
