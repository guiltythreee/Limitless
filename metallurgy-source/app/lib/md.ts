// Metallurgy's binding of the shared Limitless content format (shared/content/markdown.mjs).
import { createMarkdown } from "../../../shared/content/markdown.mjs";
import { texToHtml } from "./tex";

export const { mdInline, mdToHtml } = createMarkdown({
  texToHtml,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? "",
});
