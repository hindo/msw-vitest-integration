import type { WithInfo } from "./common";

export type Location = {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: `https://rickandmortyapi.com/api/character/${number}`[];
  url: `https://rickandmortyapi.com/api/location/${number}`;
  created: string;
};

export type Locations = WithInfo<Location[]>;
