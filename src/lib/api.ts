
const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://velnora-impex-backend.onrender.com/api"
).replace(/\/+$/, "");

export async function getProducts() {
  const url = `${API_URL}/products`;

  console.log("Fetching Products From:", url);

  try {
    const response = await fetch(url, {
      cache: "no-store",
    });

    console.log("Products API Status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `API Error ${response.status}: ${errorText}`
      );
    }

    const data = await response.json();

    console.log("Products Received:", data);

    return data;
  } catch (error) {
    console.error("Products API Failed:", error);
    throw error;
  }
}
