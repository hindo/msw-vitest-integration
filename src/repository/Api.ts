import { API_URL } from "./consts";
import type { Item } from "../models/Item";
import type { List } from "../models/List";

export const getList = async (): Promise<List> => {
  const response = await fetch(`${API_URL}/character`);
  return response.json();
};

export const getItem = async (id: Item["id"]): Promise<Item> => {
  const response = await fetch(`${API_URL}/${id}`);
  return response.json();
};
