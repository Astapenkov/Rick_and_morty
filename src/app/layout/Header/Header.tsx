import { Navigation } from "../../../features/navigation/ui/Navigation";
import { Logo } from "../../../shared/ui/Logo";
import styles from "./Header.module.scss";
import { FavoriteCount } from "../../../features/favorite/ui/FavoriteCount";
import { ROUTES } from "../../../shared/router/routes";
import type { NavItem } from "../../../features/navigation/model/type";

const NAV_ITEMS: readonly NavItem[] = [
  {
    to: ROUTES.home,
    title: "Home",
  },
  {
    to: ROUTES.favorite,
    title: "Favorite",
    afterSlot: FavoriteCount,
  },
] as const;

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`${styles.headerContainer} container`}>
        <Logo />
        <Navigation navItems={NAV_ITEMS} />
      </div>
    </header>
  );
}
