import { safeFetchJson } from "./safeFetchJson";

export default async function getVideos() {
  return safeFetchJson("/video/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
