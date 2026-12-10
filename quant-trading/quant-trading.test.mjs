import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { QUANT_TRADING_TOPICS, QUANT_TRADING_GROUPS } from "./topics.mjs";
import { QUANT_TOPIC_RESOURCES } from "./resources.mjs";
import { QUANT_TRADING_STUDIES_REGISTRATION } from "./registration.ts";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const js=readFileSync(new URL("./quant-trading.js",import.meta.url),"utf8");
assert.equal(QUANT_TRADING_TOPICS.length,48);
assert.equal(new Set(QUANT_TRADING_TOPICS.map((topic)=>topic.id)).size,48);
assert.equal(QUANT_TRADING_GROUPS.length,5);
assert.equal(QUANT_TRADING_STUDIES_REGISTRATION.content.filter((item)=>item.kind==="topic").length,48);
assert.deepEqual(QUANT_TRADING_STUDIES_REGISTRATION.pathways[0].contentIds,QUANT_TRADING_TOPICS.map((topic)=>topic.id));
assert.deepEqual(Object.keys(QUANT_TOPIC_RESOURCES).sort(),QUANT_TRADING_TOPICS.map((topic)=>topic.id).sort());
assert.ok(QUANT_TRADING_TOPICS.every((topic)=>topic.summary&&topic.objective&&topic.concepts.length>=4&&topic.focus&&topic.prerequisites));
for (const topic of QUANT_TRADING_TOPICS) {
  const resource=QUANT_TOPIC_RESOURCES[topic.id];
  assert.ok(["sufficient","partial"].includes(resource.status),topic.id+" must have a resource status");
  assert.ok(resource.items.length>=2,topic.id+" must have at least two direct resources");
  assert.ok(resource.items.every((item)=>item.title&&item.url.startsWith("https://")&&item.use),topic.id+" resource links need a title, HTTPS URL and explicit usage");
  assert.ok(resource.gap,topic.id+" must state the remaining gap");
}
// every topic's group exists and groups are contiguous in the topic order
const groupTitles=QUANT_TRADING_GROUPS.map((group)=>group.title);
assert.ok(QUANT_TRADING_TOPICS.every((topic)=>groupTitles.includes(topic.group)),"every topic needs a known group");
const seen=[];for(const topic of QUANT_TRADING_TOPICS){if(seen[seen.length-1]!==topic.group)seen.push(topic.group);}
assert.deepEqual(seen,groupTitles,"topics must be ordered contiguously by stage");
// page counts must match the data
assert.ok(html.includes("<strong>"+QUANT_TRADING_TOPICS.length+" topics</strong>"),"sidebar topic count must match the data");
assert.ok(html.includes("<span>"+QUANT_TRADING_GROUPS.length+" stages</span><span>"+QUANT_TRADING_TOPICS.length+" topics</span>"),"hero counts must match the data");
// no duplicate resource URLs within a topic, and no search or catalogue pages as resources
for(const topic of QUANT_TRADING_TOPICS){const urls=QUANT_TOPIC_RESOURCES[topic.id].items.map((item)=>item.url);assert.equal(new Set(urls).size,urls.length,topic.id+" has a duplicate resource URL");}
for(const topic of QUANT_TRADING_TOPICS)for(const item of QUANT_TOPIC_RESOURCES[topic.id].items)assert.ok(!/search\/\?q=|learn\.mit\.edu\/?$/.test(item.url),topic.id+" must not link to a generic search page: "+item.url);
assert.ok(html.includes('id="topic-navigation"')&&html.includes('id="topic-detail"')&&html.includes('id="topic-resources"'));
assert.ok(js.includes('setAttribute("role","tab")')&&js.includes('aria-selected')&&js.includes("renderResources(id)"));
console.log("Quant Trading workspace: 48 topics, five stages, registration and complete resource coverage passed.");
