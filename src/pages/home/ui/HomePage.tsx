import { HeaderWithSearch } from "./HeaderWithSearch";
import { CharactersRender } from "./CharacterRender";
import { useEffect, useState } from "react";
import { useCharacters } from "../model/hooks/useCharacters";
import { Pagination } from "../../../shared/ui/Pagination";
import { useSearchParams } from "react-router";
import { useDebounce } from "../../../shared/hooks/useDebounce";

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("name") ?? "");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const debounceSearch = useDebounce(search, 500);

  const { characters, isLoading, errorStatus, total } = useCharacters({
    debounceSearch,
    page,
  });
  const totalPages = total?.pages ?? 0;
  const isPaginationShown = Boolean(total?.pages) && totalPages > 1;

  useEffect(() => {
    setSearchParams({
      name: search,
      page: String(page),
    });
  }, [search, page, setSearchParams]);

  return (
    <>
      <HeaderWithSearch
        search={search}
        setSearch={(value) => {
          setSearch(value);
          setPage(1);
        }}
        isLoading={isLoading}
        count={total?.count}
      />

      <CharactersRender
        isLoading={isLoading}
        characters={characters}
        errorStatus={errorStatus}
        search={search}
      />

      {isPaginationShown && (
        <Pagination
          currentPage={Number(page)}
          prev={total?.prev ?? null}
          next={total?.next ?? null}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}
    </>
  );
}
