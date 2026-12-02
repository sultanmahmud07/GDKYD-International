import { BASEURL } from "../../Constant";

export default async function getReviews() {
  try {
    const result = await fetch(`${BASEURL}/review/all`, {
      cache: "no-store",
    });

    if (!result.ok) {
      return null;
    }

    return result.json();
  } catch (error) {
    console.error("Error fetching Review Data:", error);
    return null;
  }
}
