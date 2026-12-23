/**
 * Internal Combinatorics authoring metadata. Keep out of the learner-facing page
 * until the matching lessons are published.
 */
export const COMBINATORICS_STAGES = [
  {
    "id": "counting",
    "title": "Counting basics",
    "note": "Rules for counting without listing.",
    "topicIds": [
      "counting",
      "permutations",
      "combinations"
    ]
  },
  {
    "id": "binomial",
    "title": "Binomial methods",
    "note": "Expansions, identities and distributions.",
    "topicIds": [
      "binomial",
      "stars-bars",
      "inclusion"
    ]
  },
  {
    "id": "recurrence",
    "title": "Recurrence and existence",
    "note": "Sequences defined by rules, and what must exist.",
    "topicIds": [
      "recurrence",
      "pigeonhole",
      "generating"
    ]
  }
];
export const COMBINATORICS_TOPICS = [
  {
    "id": "counting",
    "stage": "counting"
  },
  {
    "id": "permutations",
    "stage": "counting"
  },
  {
    "id": "combinations",
    "stage": "counting"
  },
  {
    "id": "binomial",
    "stage": "binomial"
  },
  {
    "id": "stars-bars",
    "stage": "binomial"
  },
  {
    "id": "inclusion",
    "stage": "binomial"
  },
  {
    "id": "recurrence",
    "stage": "recurrence"
  },
  {
    "id": "pigeonhole",
    "stage": "recurrence"
  },
  {
    "id": "generating",
    "stage": "recurrence"
  }
];
