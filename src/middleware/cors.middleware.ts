import { cors } from "hono/cors";

export const corsMiddleware = cors({
  origin: (_, c) => c.env.ALLOWED_ORIGIN,
  allowMethods: ["GET", "POST", "OPTIONS"],
  allowHeaders: ["content-type"],
  maxAge: 86400
});
