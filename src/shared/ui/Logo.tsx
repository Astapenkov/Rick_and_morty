import { NavLink } from "react-router-dom";
import styles from "./Logo.module.scss";
import { CircleIcon } from "../icons/CircleIcon";
import { ROUTES } from "../router/routes";

export function Logo() {
  return (
    <div className={styles.headerLogo}>
      <NavLink className={styles.link} to={ROUTES.home}>
        <CircleIcon size={22} border={3} />
        <span className={styles.headerName}>Rick & Morty</span>
      </NavLink>
    </div>
  );
}
