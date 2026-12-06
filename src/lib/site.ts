import { cacheLife } from "next/cache";

export async function anioActual() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
