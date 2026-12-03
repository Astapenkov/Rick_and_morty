import { useFavoriteContext } from "../model/context/FavoriteContext";
import styles from "./FavoriteCount.module.scss";

export function FavoriteCount() {
  const { favorite } = useFavoriteContext();
  return <span className={styles.favoriteCount}>{favorite.size}</span>;
}
