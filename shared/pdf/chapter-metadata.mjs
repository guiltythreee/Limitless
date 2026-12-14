const CROSSREF_BASE = "https://api.crossref.org";
const THOTH_GRAPHQL = "https://api.thoth.pub/graphql";

export function normalizeDoi(value) {
  let doi = String(value ?? "").trim();
  doi = doi.replace(/^doi\s*:\s*/i, "");
  doi = doi.replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, "");
  try { doi = decodeURIComponent(doi); } catch { /* retain the literal DOI */ }
  doi = doi.trim().replace(/^\/+|\/+$/g, "");
  if (doi.length > 255 || !/^10\.\d{4,9}\/[A-Za-z0-9._;()/:+!$&=#?@,\-]+$/.test(doi)) {
    throw new TypeError("Enter a valid DOI, for example 10.11647/obp.0309.");
  }
  return doi;
}

function titleOf(value, fallback) {
  const title = Array.isArray(value) ? value[0] : value;
  const normalized = String(title ?? "").replace(/\s+/g, " ").trim();
  return normalized || fallback;
}

function parseCrossrefChapter(item) {
  return {
    title: titleOf(item?.title, ""),
    pages: String(item?.page ?? "").trim(),
    doi: String(item?.DOI ?? "").trim(),
    author: Array.isArray(item?.author)
      ? item.author.map(person => String(person?.name ?? [person?.given, person?.family].filter(Boolean).join(" ")).trim()).filter(Boolean).join("; ")
      : "",
  };
}

async function readJson(response, provider) {
  if (!response || response.ok !== true) {
    const status = response?.status;
    throw new Error(provider + " request failed" + (status ? " (HTTP " + status + ")." : "."));
  }
  try { return await response.json(); }
  catch { throw new Error(provider + " returned invalid JSON."); }
}

async function fetchCrossref(doi, fetchImpl) {
  const workUrl = CROSSREF_BASE + "/works/" + encodeURIComponent(doi);
  const workPayload = await readJson(await fetchImpl(workUrl, {
    method: "GET",
    headers: { Accept: "application/json" },
    mode: "cors",
    credentials: "omit",
  }), "Crossref");
  const work = workPayload?.message;
  if (!work) throw new Error("Crossref did not return a book record for this DOI.");

  const filter = "relation.type:is-part-of,relation.object:https://doi.org/" + doi;
  const chaptersUrl = new URL(CROSSREF_BASE + "/works");
  chaptersUrl.searchParams.set("filter", filter);
  chaptersUrl.searchParams.set("rows", "1000");
  chaptersUrl.searchParams.set("select", "DOI,title,author,page,publisher,license,type");

  const chapterPayload = await readJson(await fetchImpl(chaptersUrl.toString(), {
    method: "GET",
    headers: { Accept: "application/json" },
    mode: "cors",
    credentials: "omit",
  }), "Crossref");
  const message = chapterPayload?.message;
  const items = Array.isArray(message?.items) ? message.items : [];
  const chapters = items
    .filter(item => item?.type === "book-chapter")
    .map(parseCrossrefChapter);

  if (Number(message?.total) > items.length && items.length >= 1000) {
    throw new Error("This book has more than 1,000 indexed chapters. The metadata result was not complete.");
  }
  return {
    provider: "Crossref",
    doi,
    bookTitle: titleOf(work.title, "Untitled book"),
    chapters,
  };
}

async function fetchThoth(doi, fetchImpl) {
  const canonicalDoi = "https://doi.org/" + doi;
  const query = `{
    workByDoi(doi: "${canonicalDoi}") {
      fullTitle
      titles { title fullTitle canonical }
      relations(relationTypes: HAS_CHILD) {
        relatedWork {
          fullTitle
          copyrightHolder
          pageInterval
          firstPage
          lastPage
          doi
          contributions {
            fullName
            contributionType
          }
        }
      }
    }
  }`;
  const payload = await readJson(await fetchImpl(THOTH_GRAPHQL, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    mode: "cors",
    credentials: "omit",
    body: JSON.stringify({ query }),
  }), "Thoth");
  if (Array.isArray(payload?.errors) && payload.errors.length) {
    throw new Error("Thoth could not resolve the book metadata.");
  }
  const work = payload?.data?.workByDoi;
  if (!work) throw new Error("Thoth has no book record for this DOI.");
  const titles = Array.isArray(work.titles) ? work.titles : [];
  const canonical = titles.find(item => item?.canonical) ?? titles[0];
  const relations = Array.isArray(work.relations) ? work.relations : [];
  const chapters = relations.map(({ relatedWork: item }) => ({
    title: titleOf(item?.fullTitle, ""),
    pages: String(item?.pageInterval ??
      (item?.firstPage && item?.lastPage ? item.firstPage + "-" + item.lastPage :
        item?.firstPage ? item.firstPage + "-" + item.firstPage :
          item?.lastPage ? item.lastPage + "-" + item.lastPage : "")).trim(),
    doi: String(item?.doi ?? "").trim(),
    author: Array.isArray(item?.contributions)
      ? item.contributions
        .filter(contribution => String(contribution?.contributionType ?? "").toUpperCase() === "AUTHOR")
        .map(contribution => String(contribution?.fullName ?? "").replace(/\\s+/g, " ").trim())
        .filter(Boolean)
        .join("; ")
      : "",
  }));
  return {
    provider: "Thoth",
    doi,
    bookTitle: titleOf(canonical?.fullTitle ?? canonical?.title ?? work.fullTitle, "Untitled book"),
    chapters,
  };
}

/**
 * Fetch publisher-deposited chapter records. Crossref's parent/child DOI
 * relationship is preferred; Thoth is used when Crossref has no child records.
 * Only metadata is sent to these services; the local PDF is never uploaded.
 */
export async function fetchDoiChapterMetadata(value, options = {}) {
  const doi = normalizeDoi(value);
  const fetchImpl = options.fetchImpl ?? globalThis.fetch;
  if (typeof fetchImpl !== "function") throw new Error("This browser does not support metadata lookup.");

  const errors = [];
  try {
    const result = await fetchCrossref(doi, fetchImpl);
    if (result.chapters.length) return result;
    errors.push("Crossref has no linked chapter records.");
  } catch (error) {
    errors.push(error instanceof Error ? error.message : "Crossref lookup failed.");
  }

  try {
    const result = await fetchThoth(doi, fetchImpl);
    if (result.chapters.length) return result;
    errors.push("Thoth has no linked chapter records.");
  } catch (error) {
    errors.push(error instanceof Error ? error.message : "Thoth lookup failed.");
  }

  throw new Error(
    "No usable chapter page ranges were found for this DOI. " +
    errors.join(" ") +
    " Use PDF bookmarks, heading detection, or manual chapter boundaries instead."
  );
}

/** Parse a publisher page interval such as 1-24, iv-xii, or a single page. */
export function parseChapterPageInterval(value) {
  const text = String(value ?? "").trim().replace(/[–—]/g, "-");
  const match = /^([^\s-]+)\s*(?:-\s*([^\s-]+))?$/.exec(text);
  if (!match) return null;
  return { first: match[1], last: match[2] ?? match[1] };
}

function labelKey(value) {
  return String(value ?? "").normalize("NFKC").trim().toLocaleLowerCase("en");
}

/**
 * Convert DOI chapter page labels into zero-based PDF page starts.
 * The PDF must carry matching page labels, except when metadata proves that
 * numeric pages cover the complete, zero-offset physical document.
 */
export function mapChapterMetadataToMarkers(chapters, pageLabels, pageCount) {
  const count = Number(pageCount);
  if (!Number.isInteger(count) || count < 1) throw new RangeError("The PDF has no readable pages.");
  if (!Array.isArray(chapters) || !chapters.length) throw new Error("The DOI has no chapters with page ranges.");

  const parsed = chapters.map((chapter, index) => {
    const interval = parseChapterPageInterval(chapter?.pages);
    const title = String(chapter?.title ?? "").replace(/\s+/g, " ").trim();
    if (!interval || !title) {
      throw new Error("Chapter metadata is missing a title or valid page interval (chapter " + (index + 1) + ").");
    }
    const author = String(chapter?.author ?? "").replace(/\\s+/g, " ").trim();
    return { title, first: interval.first, last: interval.last, ...(author ? { author } : {}) };
  });

  const labelsValid = Array.isArray(pageLabels) && pageLabels.length === count &&
    pageLabels.every(label => typeof label === "string" && label.trim());
  const labelIndexes = new Map();
  if (labelsValid) {
    pageLabels.forEach((label, index) => {
      const key = labelKey(label);
      const indexes = labelIndexes.get(key) ?? [];
      indexes.push(index);
      labelIndexes.set(key, indexes);
    });
  }

  let resolved;
  if (labelsValid) {
    const find = (label, chapterTitle) => {
      const indexes = labelIndexes.get(labelKey(label)) ?? [];
      if (indexes.length !== 1) {
        throw new Error(
          'Cannot map page label "' + label + '" for "' + chapterTitle +
          '". The PDF must contain unique labels matching the publisher metadata.'
        );
      }
      return indexes[0];
    };
    resolved = parsed.map(chapter => ({
      title: chapter.title,
      start: find(chapter.first, chapter.title),
      end: find(chapter.last, chapter.title),
      ...(chapter.author ? { author: chapter.author } : {}),
    }));
  } else {
    const numeric = parsed.map(chapter => ({
      ...chapter,
      firstNumber: /^\d+$/.test(chapter.first) ? Number(chapter.first) : NaN,
      lastNumber: /^\d+$/.test(chapter.last) ? Number(chapter.last) : NaN,
    }));
    const contiguousFromFirstPage = Number.isInteger(numeric[0]?.firstNumber) &&
      numeric[0].firstNumber === 1 &&
      numeric.every(item => Number.isInteger(item.firstNumber) && Number.isInteger(item.lastNumber)) &&
      numeric.every((item, index) => index === 0 || item.firstNumber === numeric[index - 1].lastNumber + 1) &&
      numeric[numeric.length - 1].lastNumber === count;
    if (!contiguousFromFirstPage) {
      throw new Error(
        "This PDF has no embedded page labels matching the DOI metadata. Add chapter starts manually, " +
        "or use a PDF whose page labels match the publisher's printed page numbers."
      );
    }
    resolved = numeric.map(chapter => ({
      title: chapter.title,
      start: chapter.firstNumber - 1,
      end: chapter.lastNumber - 1,
    }));
  }

  resolved.sort((a, b) => a.start - b.start);
  for (let index = 0; index < resolved.length; index++) {
    const chapter = resolved[index];
    if (chapter.start < 0 || chapter.end >= count || chapter.end < chapter.start) {
      throw new Error('The page interval for "' + chapter.title + '" is outside this PDF.');
    }
    const next = resolved[index + 1];
    if (next && chapter.end >= next.start) {
      throw new Error(
        'Publisher page ranges overlap between "' + chapter.title + '" and "' + next.title + '".'
      );
    }
  }

  const markers = [];
  resolved.forEach((chapter, index) => {
    if (index > 0) {
      const previous = resolved[index - 1];
      if (previous.end + 1 < chapter.start) {
        markers.push({ p: previous.end + 1, title: "Unassigned pages" });
      }
    }
    markers.push({ p: chapter.start, title: chapter.title, ...(chapter.author ? { author: chapter.author } : {}) });
  });
  const last = resolved[resolved.length - 1];
  if (last.end < count - 1) markers.push({ p: last.end + 1, title: "End matter" });
  return markers;
}
