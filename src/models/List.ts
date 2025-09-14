import type { WithInfo } from "./common";
import type { Item } from "./Item";

export type ListInfo = {
  conunt: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type List = WithInfo<Item[]>;
