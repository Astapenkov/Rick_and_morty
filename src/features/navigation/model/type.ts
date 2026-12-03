import type { JSX } from "react/jsx-runtime";

export type NavItem = {
  to: string;
  title: string;
  afterSlot?: () => JSX.Element;
};
