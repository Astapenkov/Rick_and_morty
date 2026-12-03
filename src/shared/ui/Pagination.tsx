import clsx from "clsx";
import { Button } from "./Button";
import styles from "./Pagination.module.scss";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  prev: string | null;
  next: string | null;
  onPageChange: (page: number) => void;
};

export function Pagination({
  currentPage,
  prev,
  next,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const getPages = () => {
    if (totalPages <= 4) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }
    const startPage = Math.min(currentPage, totalPages - 2);
    return [startPage, startPage + 1, startPage + 2];
  };

  const pages = getPages();
  return (
    <nav className={styles.pages}>
      <Button
        className={clsx(styles.pages__btn, styles.hover, styles.phoneWidthBack)}
        disabled={!prev}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Назад
      </Button>
      {currentPage > 1 && (
        <>
          <Button
            className={clsx(styles.pages__btn, styles.hover)}
            key={1}
            onClick={() => onPageChange(1)}
          >
            {1}
          </Button>{" "}
          <Button className={styles.pages__btn} onClick={() => ""}>
            {" "}
            ...{" "}
          </Button>{" "}
        </>
      )}
      {pages.map((page) => (
        <Button
          className={clsx(
            styles.pages__btn,
            styles.hover,
            page === currentPage && styles["pages__btn--current"],
          )}
          key={page}
          onClick={() => onPageChange(page)}
        >
          {page}
        </Button>
      ))}
      {pages[pages.length - 1] < totalPages && (
        <>
          {" "}
          <Button className={styles.pages__btn} onClick={() => ""}>
            {" "}
            ...{" "}
          </Button>{" "}
          <Button
            className={clsx(styles.pages__btn, styles.hover)}
            onClick={() => onPageChange(totalPages)}
          >
            {" "}
            {totalPages}{" "}
          </Button>{" "}
        </>
      )}
      <Button
        className={clsx(styles.pages__btn, styles.hover, styles.phoneWidthNext)}
        disabled={!next}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Вперед
      </Button>
    </nav>
  );
}
