import { safeFetchJson } from "./safeFetchJson";

export default async function getAddBlogs() {
  return safeFetchJson("/blog/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
