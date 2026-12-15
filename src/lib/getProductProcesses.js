import { safeFetchJson } from "./safeFetchJson";

export default async function getProductProcesses() {
  return safeFetchJson("/product-process/all", {
    revalidate: 5,
    fallback: null,
  });
}
