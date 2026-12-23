// Text normalization shared with Bookkeys' EPUB importer.
export function normalizeEpubText(value) {
  let text = String(value ?? "").normalize("NFC");
  text = text
    .replace(/[‘’‛]/g, "'")
    .replace(/[“”‟]/g, '"')
    .replace(/[–—−]/g, "-")
    .replace(/…/g, "...")
    .replace(/­/g, "")
    .replace(/ﬀ/g, "ff").replace(/ﬁ/g, "fi").replace(/ﬂ/g, "fl")
    .replace(/ﬃ/g, "ffi").replace(/ﬄ/g, "ffl")
    .replace(/[  -​  ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text;
}
