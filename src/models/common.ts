export type Info = {
  conunt: number;
  pages: number;
  next: string;
  prev: string;
};

export type WithInfo<T> = {
  info: Info;
  results: T[];
};
