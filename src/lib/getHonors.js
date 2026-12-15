import { safeFetchJson } from "./safeFetchJson";

export default async function getHonors() {
  return safeFetchJson("/honor/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
