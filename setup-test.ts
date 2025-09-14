import { afterAll, afterEach, beforeAll } from "vitest";
import { cleanup } from "@testing-library/react";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";

import type { Item } from "./src/models/Item";
import type { Location } from "./src/models/Location";

const list: Partial<Item>[] = [
  {
    id: 1,
    name: "Piotrek",
    image: "adres-url",
    gender: "Pan",
    location: {
      url: "brak",
      name: "Polska",
    },
  },
  {
    id: 2,
    name: "Magdalena",
    image: "other-url",
    gender: "Pani",
    location: {
      url: "brak",
      name: "Polska",
    },
  },
];

const mockedLocation: Partial<Location>[] = [
  {
    id: 1,
    name: "Ziemia",
    type: "Planeta",
  },
];

const server = setupServer(
  http.get("*", ({ request }) => {
    console.log(
      `msw getting called: ${request.method.toUpperCase()} ${request.url}`,
    );
  }),
  http.get("https://rickandmortyapi.com/api/character", () => {
    return HttpResponse.json({ results: list, info: {} });
  }),
  http.get("https://rickandmortyapi.com/api/location", () => {
    return HttpResponse.json({ results: mockedLocation, info: {} });
  }),
);

beforeAll(() => server.listen());
afterEach(() => {
  server.resetHandlers();
  cleanup();
});
afterAll(() => server.close());
