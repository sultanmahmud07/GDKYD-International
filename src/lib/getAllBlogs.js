import { safeFetchJson } from "./safeFetchJson";
//test
export default async function getAddBlogs() {
  return safeFetchJson("/blog/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
