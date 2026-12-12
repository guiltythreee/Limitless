/**
 * Canonical Game Theory curriculum data.
 *
 * Add the user-supplied stages and topics here. The section page and Studies
 * registry both consume these exports, so search, navigation and discovery
 * stay in sync with the material actually published.
 *
 * Stage shape:
 * { id, title, note, topicIds: ["stable-topic-id", ...] }
 *
 * Topic shape:
 * { id, title, summary, objective, concepts, prerequisites, stage }
 * where stage is the matching stage id. Keep topic IDs stable once published.
 */
export const GAME_THEORY_STAGES = [];
export const GAME_THEORY_TOPICS = [];

/**
 * Topic resource shape for later curriculum additions:
 * { title, url, type, usage }
 * Use direct, publisher-owned URLs and state how each resource should be used.
 */
