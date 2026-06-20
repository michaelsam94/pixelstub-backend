import { Hono } from "hono";
import { secureHeaders } from "hono/secure-headers";
import { corsMiddleware } from "./middleware/cors.middleware";
import { errorMiddleware } from "./middleware/error.middleware";
import { healthRoute } from "./routes/health.route";
import { placeholdersRoute } from "./routes/placeholders.route";
import { presetsRoute } from "./routes/presets.route";

const app = new Hono<{ Bindings: Env }>();

app.use("*", secureHeaders());
app.use("/api/*", corsMiddleware);

app.route("/api/health", healthRoute);
app.route("/api/placeholders", placeholdersRoute);
app.route("/api/presets", presetsRoute);

app.notFound((c) =>
  c.json(
    {
      error: {
        code: "not_found",
        message: "Route not found"
      }
    },
    404
  )
);

app.onError(errorMiddleware);

export default app;
