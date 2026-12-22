process.env.OFFLINE_MODULE ||= "probability";
process.env.OFFLINE_LESSON_ID ||= "sample-space";
process.env.OFFLINE_BASE_PATH ||= "/probability/";

await import("./audit-offline-lesson.mjs");
