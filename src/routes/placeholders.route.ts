import { Hono } from "hono";
import { parsePlaceholderSpec } from "../lib/placeholder";
import { buildUpstreamUrl, fetchPlaceholderImage } from "../upstream/dummyimage.client";

export const placeholdersRoute = new Hono<{ Bindings: Env }>()
  .post("/build", async (c) => {
    const spec = parsePlaceholderSpec(await c.req.json().catch(() => ({})));
    return c.json({
      url: buildUpstreamUrl(c.env, spec),
      spec
    });
  })
  .post("/image", async (c) => {
    const spec = parsePlaceholderSpec(await c.req.json().catch(() => ({})));
    return fetchPlaceholderImage(c.env, spec);
  });
