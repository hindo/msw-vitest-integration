export type ItemOrigin = {
  name: string;
  url: string;
};

export type ItemLocation = {
  name: string;
  url: string;
};

export type ItemEpisode = string;

export type Item = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: ItemOrigin;
  location: ItemLocation;
  image: string;
  episode: ItemEpisode[];
  url: string;
  created: string;
};
