import { NavLink } from "react-router-dom";
import clsx from "clsx";
import styles from "./Navigation.module.scss";
import type { NavItem } from "../model/type";

type NavigationProps = {
  navItems: readonly NavItem[];
};

export function Navigation({ navItems }: NavigationProps) {
  return (
    <nav className={styles.header_Nav}>
      {navItems.map((item) => (
        <NavLink
          to={item.to}
          key={item.title}
          className={({ isActive }) =>
            clsx(styles.headerLink, isActive && styles.active)
          }
        >
          {item.title}
          {item.afterSlot && <item.afterSlot />}
        </NavLink>
      ))}
    </nav>
  );
}
