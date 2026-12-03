import type { ReactNode } from "react";
import { HomePage } from "../../pages/home/ui/HomePage";
import { FavoritePage } from "../../pages/favorite/ui/FavoritePage";
import { Character } from "../../pages/character/ui/Character";

type RouteConfigItem = {
  path: string;
  element: ReactNode;
};

export const ROUTES = Object.freeze({
  home: "/",
  favorite: "/favorite",
  character: (id: string | number) => `/character/${id}`,
} as const);

export const ROUTES_CONFIG: RouteConfigItem[] = [
  {
    path: ROUTES.home,
    element: <HomePage />,
  },
  {
    path: ROUTES.favorite,
    element: <FavoritePage />,
  },
  {
    path: ROUTES.character(":id"),
    element: <Character />,
  },
];
