import { BASEURL } from "../../Constant";

export default async function getProductProcesses() {
  try {
    const result = await fetch(`${BASEURL}/product-process/all`, {
      cache: "no-store",
    });

    if (!result.ok) {
      return null;
    }

    return result.json();
  } catch (error) {
    console.error("Error fetching Product Processes:", error);
    return null;
  }
}
