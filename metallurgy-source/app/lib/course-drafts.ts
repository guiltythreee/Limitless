// One draft store per course. Reset progress must also call clearAll() on its store.
import { createDraftStore } from "../platform/course-drafts";

export const mt201Drafts = createDraftStore("mm-mt201-drafts-v1");
export const mt202Drafts = createDraftStore("mm-mt202-drafts-v1");
export const mt203Drafts = createDraftStore("mm-mt203-drafts-v1");
