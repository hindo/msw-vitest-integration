import type { Locations } from "../models/Location";
import { API_URL } from "./consts";

export const getListCall = async (): Promise<Locations> => {
  const response = await fetch(`${API_URL}/location`);
  const locationResponse = await response.json();
  return locationResponse;
};
