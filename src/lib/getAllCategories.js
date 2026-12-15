import { safeFetchJson } from "./safeFetchJson";

export default async function getAllCategories() {
  return safeFetchJson("/category/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
