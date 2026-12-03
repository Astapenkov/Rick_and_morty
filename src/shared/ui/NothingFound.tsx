import type { ReactNode } from "react";
import styles from "./NothingFound.module.scss";

type NothingFoundProps = {
  icon: ReactNode;
  heading: string;
  description: string;
  actionSlot?: ReactNode;
};

export function NothingFound({
  icon,
  heading,
  description,
  actionSlot,
}: NothingFoundProps) {
  return (
    <div className={styles.nothing}>
      <div className={styles.portal}>{icon}</div>
      <h2 className={styles.title}>{heading}</h2>
      <p className={styles.text}> {description} </p>
      {actionSlot}
    </div>
  );
}
