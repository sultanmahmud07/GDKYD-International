import { BASEURL } from "../../Constant";

export default async function getSingleProductProcess(slug) {
  if (!slug) return null;

  try {
    const result = await fetch(
      `${BASEURL}/product-process/slug/${encodeURIComponent(slug)}`,
      {
        cache: "no-store",
      }
    );

    if (!result.ok) {
      return null;
    }

    return result.json();
  } catch (error) {
    console.error("Error fetching Single Product Process:", error);
    return null;
  }
}
