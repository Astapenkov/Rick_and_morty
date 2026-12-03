import { useEffect, useState } from "react";
import { useFavoriteContext } from "../../../features/favorite/model/context/FavoriteContext";
import type { CharactersDTO } from "../../../shared/api/characters/characters.type";
import { getMultipleCharacters } from "../../../shared/api/characters/characters";

export const useFavoriteCharactersList = () => {
  const { favorite } = useFavoriteContext();
  const [favoriteCharacters, setFavoriteCharacters] = useState<
    CharactersDTO["results"]
  >([]);
  const [isLoading, setLoading] = useState(false);

  useEffect(() => {
    const query = async () => {
      setLoading(true);
      const data = await getMultipleCharacters(
        Array.from(favorite, (num) => num.toString()),
      );
      setFavoriteCharacters(data);
      setLoading(false);
    };
    query();
  }, [favorite]);
  return { favoriteCharacters, isLoading };
};
