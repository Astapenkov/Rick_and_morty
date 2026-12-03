import { createContext, useContext, type ReactNode } from "react";
import { useFavoriteCharacters } from "../hooks/useFavoriteCharacters";

type FavoriteContextType = {
  favorite: Set<number>;
  handleAdd: (id: number) => void;
  handleRemove: (id: number) => void;
};

const favoriteContext = createContext<FavoriteContextType | null>(null);

const FavoriteProvider = ({ children }: { children: ReactNode }) => {
  const favoriteCharacters = useFavoriteCharacters();

  return (
    <favoriteContext.Provider value={favoriteCharacters}>
      {children}
    </favoriteContext.Provider>
  );
};

const useFavoriteContext = () => {
  const ctx = useContext(favoriteContext);
  if (!ctx) {
    throw Error(
      "useFavoriteContext Должна быть использована внутри FavoriteProvider",
    );
  }
  return ctx;
};

// eslint-disable-next-line react-refresh/only-export-components
export { FavoriteProvider, useFavoriteContext };
