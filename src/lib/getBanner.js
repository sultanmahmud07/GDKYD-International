import { safeFetchJson } from "./safeFetchJson";

export default async function getBanners(pageKey) {
  return safeFetchJson(`/web-banner/${pageKey}`, {
    revalidate: 5,
    fallback: { data: {} },
  });
}
