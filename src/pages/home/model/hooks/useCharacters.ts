import { useEffect, useState } from "react";
import { getSearchCharacter } from "../../../../shared/api/characters/characters";
import type { Character } from "../../../../shared/api/characters/characters.type";
import type { PaginationInfo } from "../../../../shared/api/common";
import { HTTPError } from "ky";

type UseCharactersProps = {
  debounceSearch: string;
  page: number;
};

export function useCharacters({ debounceSearch, page }: UseCharactersProps) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [total, setTotal] = useState<PaginationInfo>();
  const [errorStatus, setErrorStatus] = useState<number | undefined>();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const query = async () => {
      setIsLoading(true);

      try {
        const data = await getSearchCharacter(page, debounceSearch);
        setCharacters(data.results);
        setTotal(data.info);
        setErrorStatus(undefined);
      } catch (error) {
        if (error instanceof HTTPError) {
          setErrorStatus(error.response.status);
          setTotal({ count: 0, pages: 0, next: null, prev: null });
        }
      } finally {
        setIsLoading(false);
      }
    };
    query();
  }, [debounceSearch, page]);
  return { characters, total, errorStatus, isLoading };
}
