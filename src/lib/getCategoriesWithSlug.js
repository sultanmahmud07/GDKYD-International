import { safeFetchJson } from "./safeFetchJson";

export default async function getCategoriesWithSlug() {
  return safeFetchJson("/category/retrieve/skip-product", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
