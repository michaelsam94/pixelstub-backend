import { z } from "zod";
import { validationError } from "./app-error";

const HEX_PATTERN = /^[0-9a-fA-F]{1,2}$|^[0-9a-fA-F]{3}$|^[0-9a-fA-F]{6}$/;
const FORMAT_PATTERN = /^(png|jpg|jpeg|gif|webp)$/;

export const placeholderSpecSchema = z.object({
  width: z.coerce.number().int().min(1).max(5000),
  height: z.coerce.number().int().min(1).max(5000),
  bgHex: z.string().regex(HEX_PATTERN, "Use 1, 2, 3, or 6 hex characters"),
  fgHex: z.string().regex(HEX_PATTERN, "Use 1, 2, 3, or 6 hex characters").default("000000"),
  format: z.string().regex(FORMAT_PATTERN).default("png"),
  text: z.string().max(200).default("")
});

export type PlaceholderSpec = z.infer<typeof placeholderSpecSchema>;

export type BuildPlaceholderResponse = {
  url: string;
  spec: PlaceholderSpec;
};

export function parsePlaceholderSpec(input: unknown): PlaceholderSpec {
  const parsed = placeholderSpecSchema.safeParse(input);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    throw validationError(issue?.message ?? "Invalid placeholder request");
  }
  return parsed.data;
}

export function buildDummyImageUrl(baseUrl: string, spec: PlaceholderSpec): string {
  const base = baseUrl.replace(/\/+$/, "");
  const encodedText = encodeURIComponent(spec.text);
  return `${base}/${spec.width}x${spec.height}/${spec.bgHex}/${spec.fgHex}.${spec.format}&text=${encodedText}`;
}
