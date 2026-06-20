import { AppError } from "../lib/app-error";
import { buildDummyImageUrl, PlaceholderSpec } from "../lib/placeholder";

export function buildUpstreamUrl(env: Env, spec: PlaceholderSpec): string {
  return buildDummyImageUrl(env.UPSTREAM_BASE_URL, spec);
}

export async function fetchPlaceholderImage(env: Env, spec: PlaceholderSpec): Promise<Response> {
  const upstreamUrl = buildUpstreamUrl(env, spec);

  let upstreamResponse: Response;
  try {
    upstreamResponse = await fetch(upstreamUrl, {
      signal: AbortSignal.timeout(5000),
      cf: {
        cacheTtl: 60 * 60 * 24,
        cacheEverything: true
      }
    });
  } catch {
    throw new AppError(502, "upstream_failure", "Placeholder image service is unavailable");
  }

  if (!upstreamResponse.ok) {
    throw new AppError(502, "upstream_failure", "Placeholder image service returned an error");
  }

  const headers = new Headers(upstreamResponse.headers);
  headers.set("cache-control", "public, max-age=86400, immutable");
  headers.set("x-content-type-options", "nosniff");

  return new Response(upstreamResponse.body, {
    status: upstreamResponse.status,
    headers
  });
}
