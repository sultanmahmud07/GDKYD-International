import { safeFetchJson } from "./safeFetchJson";

export default async function getHomeBannerData() {
  return safeFetchJson("/hero/retrive/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
