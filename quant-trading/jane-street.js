import { mountTopicList } from "./topic-list-view.js";

const $ = (id) => document.getElementById(id);
mountTopicList($("route"), { progress: $("progress"), count: $("status"), now: $("today"), plan: true });
