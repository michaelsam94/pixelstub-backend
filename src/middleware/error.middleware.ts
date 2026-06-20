import type { ErrorHandler } from "hono";
import { AppError } from "../lib/app-error";

export const errorMiddleware: ErrorHandler<{ Bindings: Env }> = (error, c) => {
  if (error instanceof AppError) {
    return c.json(
      {
        error: {
          code: error.code,
          message: error.message
        }
      },
      error.statusCode as 422 | 500 | 502
    );
  }

  console.error(error);
  return c.json(
    {
      error: {
        code: "internal_error",
        message: "Unexpected server error"
      }
    },
    500
  );
};
