import { safeFetchJson } from "./safeFetchJson";

export default async function getPortfolioImage() {
  return safeFetchJson("/portfolio/all", {
    revalidate: 5,
    fallback: { data: [] },
  });
}
