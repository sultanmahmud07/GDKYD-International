import { BASEURL } from "../../Constant";

/**
 * Fetches JSON from the backend API with a timeout and safe fallback so
 * transient network timeouts during CI/CD builds do not crash prerendering.
 */
export async function safeFetchJson(
  endpoint,
  { revalidate = 5, fallback = { data: [] }, timeoutMs = 5000 } = {}
) {
  try {
    const response = await fetch(`${BASEURL}${endpoint}`, {
      next: { revalidate },
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!response.ok) {
      return fallback;
    }

    return await response.json();
  } catch (error) {
    if (error?.digest === "DYNAMIC_SERVER_USAGE") {
      throw error;
    }
    console.warn(
      `API fetch fallback for ${endpoint}:`,
      error?.message || error
    );
    return fallback;
  }
}
