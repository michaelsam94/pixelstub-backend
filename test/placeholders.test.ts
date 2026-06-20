import { describe, expect, it } from "vitest";
import app from "../src";

const env = {
  ALLOWED_ORIGIN: "http://localhost:5173",
  UPSTREAM_BASE_URL: "https://dummyimage.com"
};

describe("placeholders API", () => {
  it("builds deterministic dummyimage URLs", async () => {
    const response = await app.request(
      "/api/placeholders/build",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          width: 1200,
          height: 630,
          bgHex: "fff",
          fgHex: "18181B",
          format: "png",
          text: "PixelStub"
        })
      },
      env
    );

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      url: "https://dummyimage.com/1200x630/fff/18181B.png&text=PixelStub"
    });
  });

  it("rejects invalid dimensions with 422", async () => {
    const response = await app.request(
      "/api/placeholders/build",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          width: 0,
          height: 630,
          bgHex: "fff"
        })
      },
      env
    );

    expect(response.status).toBe(422);
  });
});
