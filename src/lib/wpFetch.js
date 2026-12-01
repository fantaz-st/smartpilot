export async function wpFetch(query, variables = {}) {
  const endpoint = process.env.WP_GRAPHQL_ENDPOINT;

  if (!endpoint) {
    throw new Error("WP_GRAPHQL_ENDPOINT is not configured");
  }

  let response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ query, variables }),
      next: { revalidate: 300 },
    });
  } catch (error) {
    throw new Error(`Unable to reach WPGraphQL: ${error instanceof Error ? error.message : "Unknown network error"}`);
  }

  let payload;

  try {
    payload = await response.json();
  } catch {
    throw new Error(`WPGraphQL returned invalid JSON (HTTP ${response.status})`);
  }

  if (!response.ok) {
    throw new Error(payload?.errors?.[0]?.message || `WPGraphQL request failed (HTTP ${response.status})`);
  }

  if (payload.errors?.length) {
    throw new Error(payload.errors[0]?.message || "WPGraphQL error");
  }

  return payload.data;
}
