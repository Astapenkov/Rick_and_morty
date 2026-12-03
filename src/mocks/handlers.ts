import { http, HttpResponse } from "msw";

// 🔴 флаг: true = отдавать 500 на поиск
let forceSearchError = true;

export function setForceSearchError(value: boolean) {
  forceSearchError = value;
  console.log("[MSW] forceSearchError =", value);
}

const mockCharacter = (id: number, name: string) => ({
  id,
  name,
  status: "Alive",
  species: "Human",
  type: "",
  gender: "Male",
  origin: { name: "Earth", url: "" },
  location: { name: "Earth", url: "" },
  image: `https://rickandmortyapi.com/api/character/avatar/${id}.jpeg`,
  episode: [],
  url: `https://rickandmortyapi.com/api/character/${id}`,
  created: "2017-11-04T18:48:46.250Z",
});

export const handlers = [
  http.get("https://rickandmortyapi.com/api/character", ({ request }) => {
    const url = new URL(request.url);
    const name = url.searchParams.get("name");

    // 500 только если флаг включён И есть поиск
    if (name && forceSearchError) {
      return HttpResponse.json(
        { error: "Internal Server Error" },
        { status: 500 },
      );
    }

    return HttpResponse.json({
      info: { count: 2, pages: 1, next: null, prev: null },
      results: [
        mockCharacter(1, "Mocked Rick"),
        mockCharacter(2, "Mocked Morty"),
      ],
    });
  }),
];
