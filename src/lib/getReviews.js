import { safeFetchJson } from "./safeFetchJson";

export default async function getReviews() {
  return safeFetchJson("/review/all", { revalidate: 5, fallback: null });
}
