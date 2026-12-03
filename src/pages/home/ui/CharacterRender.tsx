import { FavoriteButton } from "../../../features/favorite/ui/FavoriteButton";
import type { Character } from "../../../shared/api/characters/characters.type";
import { CharacterCard } from "./CharacterCard";
import styles from "./Character.module.scss";
import { RenderNothingFound } from "./RenderNothingFound";
import { LoadingCharacter } from "../../../shared/ui/LoadingCharacter";

type CharacterRenderProps = {
  isLoading: boolean;
  errorStatus: number | undefined;
  characters: Character[];
  search: string;
};

export function CharactersRender({
  isLoading,
  characters,
  errorStatus,
  search,
}: CharacterRenderProps) {
  if (errorStatus)
    return <RenderNothingFound errorStatus={errorStatus} search={search} />;
  if (!isLoading)
    return (
      <ul className={`${styles.cardBox} container`}>
        {characters.map((character) => (
          <CharacterCard
            afterSlot={
              <FavoriteButton characterId={character.id} variant="icon" />
            }
            key={character.id}
            character={character}
          />
        ))}
      </ul>
    );
  return <LoadingCharacter isLoading={isLoading} length={8} />;
}
