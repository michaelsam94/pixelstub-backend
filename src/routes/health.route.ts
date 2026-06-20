import { Hono } from "hono";

export const healthRoute = new Hono<{ Bindings: Env }>().get("/", (c) =>
  c.json({ status: "ok" })
);
