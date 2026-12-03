import { useState } from "react";

const FAVORITE_CHARACTERS_STORAGE_KEY = "favorite";

const getInitialValue = (key: string): Set<number> => {
  const value = localStorage.getItem(key);
  if (!value) {
    return new Set();
  }
  return new Set(JSON.parse(value) as number[]);
};

export function useFavoriteCharacters() {
  const [favorite, setFavorite] = useState(
    getInitialValue(FAVORITE_CHARACTERS_STORAGE_KEY),
  );

  const handleAdd = (id: number) => {
    setFavorite((prev) => {
      const newFavorite = new Set(prev);
      newFavorite.add(id);
      localStorage.setItem(
        FAVORITE_CHARACTERS_STORAGE_KEY,
        JSON.stringify([...newFavorite]),
      );
      return newFavorite;
    });
  };

  const handleRemove = (id: number) => {
    setFavorite((prev) => {
      const newFavorite = new Set(prev);
      newFavorite.delete(id);
      localStorage.setItem(
        FAVORITE_CHARACTERS_STORAGE_KEY,
        JSON.stringify([...newFavorite]),
      );
      return newFavorite;
    });
  };

  return { favorite, handleAdd, handleRemove };
}
