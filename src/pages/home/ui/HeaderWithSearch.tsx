import { Input } from "./Input";
import styles from "./HeaderWithSearch.module.scss";

type HeaderWithSearchProps = {
  search: string;
  setSearch: (value: string) => void;
  isLoading: boolean;
  count: number | undefined;
};

export function HeaderWithSearch({
  search,
  setSearch,
  isLoading,
  count,
}: HeaderWithSearchProps) {
  return (
    <div className={`${styles.toolbar} container`}>
      <h1 className={styles.title}>Персонажи</h1>
      <Input value={search} onChange={setSearch} />
      {!isLoading ? (
        <span className={styles.count}>Найдено {count}</span>
      ) : undefined}
    </div>
  );
}
