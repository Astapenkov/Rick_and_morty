import { CharacterCard } from "../../home/ui/CharacterCard";
import { useFavoriteCharactersList } from "../model/useFavoriteCharactersList";
import { FavoriteCount } from "../../../features/favorite/ui/FavoriteCount";
import styles from "./FavoritePage.module.scss";
import { CircleIcon } from "../../../shared/icons/CircleIcon";
import { NothingFound } from "../../../shared/ui/NothingFound";
import { Button } from "../../../shared/ui/Button";
import { FavoriteButton } from "../../../features/favorite/ui/FavoriteButton";
import { LoadingCharacter } from "../../../shared/ui/LoadingCharacter";
import { useFavoriteContext } from "../../../features/favorite/model/context/FavoriteContext";

export function FavoritePage() {
  const { favoriteCharacters, isLoading } = useFavoriteCharactersList();
  const { favorite } = useFavoriteContext();

  return (
    <div className="container">
      <div className={styles.headerFavorite}>
        <h1 className={styles.headerName}>Избранное</h1>

        {favoriteCharacters.length > 0 && (
          <span className={styles.headerFavorite_count}>
            {<FavoriteCount />}{" "}
            {favoriteCharacters.length < 2 ? "персонаж" : "персонажа"}
          </span>
        )}
      </div>

      {favorite.size === 0 && (
        <NothingFound
          icon={<CircleIcon border={1} size={96} />}
          heading="В избранном пусто"
          description="Нажми на сердечко у любой карточки на главной, и персонаж появится здесь."
          actionSlot={
            <Button
              variant={"default"}
              children={<a href="/">Перейти к персонажам</a>}
            />
          }
        />
      )}

      <ul className={styles.cardBox}>
        {isLoading && (
          <LoadingCharacter isLoading={isLoading} length={favorite.size} />
        )}
        {favoriteCharacters.map((character) => (
          <CharacterCard
            afterSlot={
              <FavoriteButton characterId={character.id} variant="icon" />
            }
            key={character.id}
            character={character}
          />
        ))}
      </ul>
    </div>
  );
}
