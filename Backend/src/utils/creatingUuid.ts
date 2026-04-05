import { v4 } from "uuid";

export async function creatingUUID() {
  return v4().toLowerCase();
}
