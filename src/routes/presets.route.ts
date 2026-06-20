import { Hono } from "hono";

const presets = [
  { label: "Open Graph", width: 1200, height: 630 },
  { label: "Square", width: 1080, height: 1080 },
  { label: "Wide", width: 1920, height: 1080 },
  { label: "Avatar", width: 512, height: 512 }
] as const;

export const presetsRoute = new Hono<{ Bindings: Env }>().get("/", (c) =>
  c.json({ presets })
);
