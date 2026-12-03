import { SearchIcon } from "../../../shared/icons/SearchIcon";
import styles from "./Input.module.scss";
type InputsProps = {
  value: string;
  onChange: (value: string) => void;
};

export function Input({ value, onChange }: InputsProps) {
  return (
    <div className={styles.search}>
      <SearchIcon className={styles.icon} />
      <input
        className={styles.inputChar}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Поиск по имени"
        type="text"
      />
    </div>
  );
}
