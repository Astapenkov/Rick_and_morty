import type { Character, CharactersDTO } from "./characters.type";
import { apiBaseHttp } from "../api";

export async function getCharacters() {
  const response = await apiBaseHttp.get<CharactersDTO>("character").json();

  return response;
}

export async function getSingleCharacter(id: string) {
  const response = await apiBaseHttp.get<Character>(`character/${id}`).json();
  return response;
}

export async function getMultipleCharacters(ids: string[]) {
  if (ids.length === 0) return [];
  const response = await apiBaseHttp
    .get<CharactersDTO["results"]>(`character/${ids}`)
    .json();

  return Array.isArray(response) ? response : [response];
}

export async function getSearchCharacter(page: number, name?: string) {
  const response = await apiBaseHttp
    .get("character", {
      searchParams: {
        page,
        ...(name ? { name } : {}),
      },
    })
    .json<CharactersDTO>();
  return response;
}
