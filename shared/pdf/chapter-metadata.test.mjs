import assert from "node:assert/strict";
import test from "node:test";
import {
  fetchDoiChapterMetadata,
  mapChapterMetadataToMarkers,
  normalizeDoi,
  parseChapterPageInterval,
} from "./chapter-metadata.mjs";

test("normalizes DOI URLs and doi: prefixes", () => {
  assert.equal(normalizeDoi(" https://doi.org/10.11647/obp.0309 "), "10.11647/obp.0309");
  assert.equal(normalizeDoi("doi:10.11647/obp.0309"), "10.11647/obp.0309");
  assert.equal(normalizeDoi("10.1000%2FABC"), "10.1000/ABC");
  assert.throws(() => normalizeDoi("not-a-doi"), /valid DOI/i);
});

test("parses numeric and roman page intervals", () => {
  assert.deepEqual(parseChapterPageInterval("1–24"), { first: "1", last: "24" });
  assert.deepEqual(parseChapterPageInterval("iv-xii"), { first: "iv", last: "xii" });
  assert.deepEqual(parseChapterPageInterval("17"), { first: "17", last: "17" });
  assert.equal(parseChapterPageInterval("page 1 to 20"), null);
});

test("maps publisher labels to physical zero-based indices and preserves gaps", () => {
  const markers = mapChapterMetadataToMarkers([
    { title: "Preface", pages: "i-ii", author: "R. Editor" },
    { title: "Chapter 1", pages: "1-4", author: "A. Author" },
    { title: "Chapter 2", pages: "7-9" },
  ], ["cover", "i", "ii", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], 13);
  assert.deepEqual(markers, [
    { p: 1, title: "Preface", author: "R. Editor" },
    { p: 3, title: "Chapter 1", author: "A. Author" },
    { p: 7, title: "Unassigned pages" },
    { p: 9, title: "Chapter 2" },
    { p: 12, title: "End matter" },
  ]);
});

test("maps numeric metadata to physical pages only when the full PDF is covered from page one", () => {
  assert.deepEqual(mapChapterMetadataToMarkers([
    { title: "Chapter 1", pages: "1-3" },
    { title: "Chapter 2", pages: "4-5" },
  ], null, 5), [
    { p: 0, title: "Chapter 1" },
    { p: 3, title: "Chapter 2" },
  ]);
  assert.throws(() => mapChapterMetadataToMarkers([
    { title: "Chapter 1", pages: "5-10" },
  ], null, 12), /no embedded page labels/i);
});

test("rejects missing, duplicate, and overlapping page metadata", () => {
  assert.throws(() => mapChapterMetadataToMarkers([{ title: "Chapter 1", pages: "" }], ["1"], 1), /missing a title or valid page interval/i);
  assert.throws(() => mapChapterMetadataToMarkers([
    { title: "Chapter 1", pages: "1-3" },
  ], ["1", "2", "2", "4"], 4), /unique labels/i);
  assert.throws(() => mapChapterMetadataToMarkers([
    { title: "Chapter 1", pages: "1-4" },
    { title: "Chapter 2", pages: "4-5" },
  ], ["1", "2", "3", "4", "5"], 5), /overlap/i);
});

test("prefers Crossref child relationships and returns publisher metadata", async () => {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({ url: String(url), init });
    if (String(url).includes("/works/10.1000%2Fparent")) {
      return { ok: true, json: async () => ({ message: { title: ["Parent book"] } }) };
    }
    return { ok: true, json: async () => ({
      message: { total: 1, items: [{
        type: "book-chapter", DOI: "10.1000/chapter1", title: ["Introduction"],
        page: "1-12", author: [{ given: "A", family: "Author" }],
      }] },
    }) };
  };
  const result = await fetchDoiChapterMetadata("10.1000/parent", { fetchImpl });
  assert.equal(result.provider, "Crossref");
  assert.equal(result.bookTitle, "Parent book");
  assert.deepEqual(result.chapters, [{
    title: "Introduction", pages: "1-12", doi: "10.1000/chapter1", author: "A Author",
  }]);
  assert.equal(calls.length, 2);
  const relationUrl = new URL(calls[1].url);
  assert.equal(relationUrl.searchParams.get("filter"), "relation.type:is-part-of,relation.object:https://doi.org/10.1000/parent");
});

test("falls back to Thoth when Crossref has no linked chapter records", async () => {
  let callIndex = 0;
  const fetchImpl = async (url, init) => {
    callIndex++;
    if (callIndex === 1) return { ok: true, json: async () => ({ message: { title: ["Parent"] } }) };
    if (callIndex === 2) return { ok: true, json: async () => ({ message: { total: 0, items: [] } }) };
    assert.equal(String(url), "https://api.thoth.pub/graphql");
    assert.equal(init.method, "POST");
    return { ok: true, json: async () => ({
      data: { workByDoi: {
        fullTitle: "Parent",
        titles: [{ title: "Parent canonical", fullTitle: "Parent canonical", canonical: true }],
        relations: [{ relatedWork: {
          fullTitle: "Chapter A", pageInterval: "iv-viii", doi: "https://doi.org/10.1000/chapter-a",
          copyrightHolder: "Publisher (not an author)",
          contributions: [
            { fullName: "Chapter Author", contributionType: "AUTHOR" },
            { fullName: "Chapter Editor", contributionType: "EDITOR" },
          ],
        } }],
      } },
    }) };
  };
  const result = await fetchDoiChapterMetadata("10.1000/parent", { fetchImpl });
  assert.equal(result.provider, "Thoth");
  assert.equal(result.bookTitle, "Parent canonical");
  assert.equal(result.chapters[0].pages, "iv-viii");
  assert.equal(result.chapters[0].author, "Chapter Author");
});

test("reports unavailable metadata providers without mutating local book data", async () => {
  const fetchImpl = async () => ({ ok: false, status: 503 });
  await assert.rejects(fetchDoiChapterMetadata("10.1000/parent", { fetchImpl }), /No usable chapter page ranges/i);
});
