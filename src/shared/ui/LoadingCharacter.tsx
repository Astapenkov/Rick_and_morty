import { CharacterCard } from "../../pages/home/ui/CharacterCard";
import styles from "./LoadingCharacter.module.scss";

type LoadingCharacterProps = {
  length: number;
  isLoading: boolean;
};

export function LoadingCharacter({ length, isLoading }: LoadingCharacterProps) {
  return (
    <div>
      <ul className={styles.cardBox}>
        {Array.from({ length: length }).map((_, index) => (
          <CharacterCard key={index} isLoading={isLoading} />
        ))}
      </ul>
    </div>
  );
}
