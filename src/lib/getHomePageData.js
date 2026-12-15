import { safeFetchJson } from "./safeFetchJson";

export default async function getHomePageData() {
  return safeFetchJson("/web-home", {
    revalidate: 5,
    fallback: { data: {} },
  });
}
