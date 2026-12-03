import type { PaginationInfo } from "../common";

type CharacterStatus = "Alive" | "Dead" | "unknown";
type CharacterGender = "Female" | "Male" | "Genderless" | "unknown";
type CharacterOrigin = { name: string; url: string };
type CharacterLocation = { name: string; url: string };

type Character = {
  id: number;
  name: string;
  status: CharacterStatus;
  species: string;
  type: string;
  gender: CharacterGender;
  origin: CharacterOrigin;
  location: CharacterLocation;
  image: string;
  episode: string[];
  url: string;
  created: string;
};

type CharactersDTO = {
  info: PaginationInfo;
  results: Character[];
};

export type {
  CharacterStatus,
  CharacterGender,
  CharacterOrigin,
  Character,
  CharactersDTO,
};
