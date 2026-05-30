// src/components/modules/Pagination.jsx
import styles from "./Pagination.module.css";

function Pagination({ currentPage, totalPages, onPageChange, darkMode = true }) {
  
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } 
      else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      }
      else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className={`${styles.pagination} ${darkMode ? styles.dark : styles.light}`}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={styles.pageButton}
      >
        ◀ قبلی
      </button>

      <div className={styles.pageNumbers}>
        {getPageNumbers().map((page, index) => (
          page === '...' ? (
            <span key={index} className={styles.dots}>...</span>
          ) : (
            <button
              key={index}
              onClick={() => onPageChange(page)}
              className={`${styles.pageNumber} ${currentPage === page ? styles.active : ''}`}
            >
              {page}
            </button>
          )
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={styles.pageButton}
      >
        بعدی ▶
      </button>
    </div>
  );
}

export default Pagination;