"use strict";

const assert = require("node:assert/strict");

global.window = global;
require("../historical-atlas/data/sources.js");
require("../historical-atlas/data/causal.js");
require("../historical-atlas/data/learning.js");
require("../historical-atlas/data/eras.js");
require("../historical-atlas/data/routes.js");
require("../historical-atlas/data/events.js");
require("../historical-atlas/data/dalrymple.js");

const eras = global.HISTORICAL_ERAS;
const routes = global.HISTORICAL_ROUTES;
const events = global.HISTORICAL_EVENTS;
const dalrymple = global.DALRYMPLE_INSIGHTS;
const sources = global.HISTORICAL_SOURCES;
const causalEvents = global.HISTORICAL_CAUSAL_EVENTS;
const learning = global.HISTORICAL_LEARNING;

assert.ok(Array.isArray(eras) && eras.length > 0, "At least one era is required");
assert.ok(Array.isArray(events), "Events must be an array");
assert.ok(routes && typeof routes === "object", "Routes must be an object");
assert.ok(dalrymple && Array.isArray(dalrymple.milestones), "Dalrymple milestones are required");
assert.ok(Array.isArray(sources) && sources.length > 0, "Source catalogue is required");
assert.ok(Array.isArray(causalEvents) && causalEvents.length > 0, "Causal events are required");
assert.ok(learning && typeof learning === "object", "Historical learning data is required");

const sourceIds = new Set();
for (const source of sources) {
  assert.ok(source.id && !sourceIds.has(source.id), `Source id must be unique: ${source.id}`);
  sourceIds.add(source.id);
  assert.ok(source.title && source.type && source.scope, `Incomplete source record: ${source.id}`);
}

const eraIds = new Set();
for (const era of eras) {
  assert.ok(era.id && !eraIds.has(era.id), `Era id must be unique: ${era.id}`);
  eraIds.add(era.id);
  assert.ok(era.startYear <= era.endYear, `Invalid era range: ${era.id}`);
  assert.ok(Array.isArray(era.territories), `Territories missing: ${era.id}`);
  assert.ok(Array.isArray(era.keyEvents), `Key events missing: ${era.id}`);
}

const causalEventIds = new Set(causalEvents.map((event) => event.id));
const relationIds = new Set();
for (const relation of learning.relations || []) {
  assert.ok(relation.id && !relationIds.has(relation.id), `Relation id must be unique: ${relation.id}`);
  relationIds.add(relation.id);
  assert.ok(causalEventIds.has(relation.from), `Unknown relation origin: ${relation.from}`);
  assert.ok(causalEventIds.has(relation.to), `Unknown relation target: ${relation.to}`);
  assert.notEqual(relation.from, relation.to, `Relation cannot point to itself: ${relation.id}`);
  assert.ok(relation.relation && relation.explanation && relation.confidence,
    `Incomplete historical relation: ${relation.id}`);
}

for (const era of eras) {
  assert.ok((learning.primarySources || []).some((source) => source.eraId === era.id),
    `Era needs a primary-source exercise: ${era.id}`);
  assert.ok((learning.interpretations || []).some((item) => item.eraId === era.id),
    `Era needs an interpretation exercise: ${era.id}`);
}

for (const source of learning.primarySources || []) {
  assert.ok(eraIds.has(source.eraId), `Unknown era on primary source: ${source.id}`);
  assert.ok(source.title && source.creator && source.sourceType && source.provenance,
    `Incomplete primary source: ${source.id}`);
  assert.ok(Array.isArray(source.prompts) && source.prompts.length >= 3,
    `Primary source needs at least three analysis prompts: ${source.id}`);
}

for (const interpretation of learning.interpretations || []) {
  assert.ok(eraIds.has(interpretation.eraId), `Unknown era on interpretation: ${interpretation.eraId}`);
  assert.ok(interpretation.question && Array.isArray(interpretation.positions) && interpretation.positions.length >= 2,
    `Interpretation needs a question and competing positions: ${interpretation.eraId}`);
}

for (const theme of learning.themes || []) {
  assert.ok(theme.id && theme.title && theme.question, `Incomplete theme: ${theme.id}`);
  assert.ok(Array.isArray(theme.eventIds) && theme.eventIds.length >= 3, `Theme needs at least three events: ${theme.id}`);
  theme.eventIds.forEach((eventId) => assert.ok(causalEventIds.has(eventId), `Unknown theme event: ${eventId}`));
}

for (const event of events) {
  assert.ok(eraIds.has(event.eraId), `Unknown eraId on event ${event.id}: ${event.eraId}`);
  assert.ok(Number.isFinite(event.year), `Invalid event year: ${event.id}`);
  const era = eras.find((candidate) => candidate.id === event.eraId);
  assert.ok(event.year >= era.startYear && event.year <= era.endYear,
    `Event ${event.id} falls outside its referenced era ${event.eraId}`);
}

const causalIds = new Set();
const causalDirections = new Set(["rise", "consolidation", "pressure", "decline", "transition"]);
for (const event of causalEvents) {
  assert.ok(event.id && !causalIds.has(event.id), `Causal event id must be unique: ${event.id}`);
  causalIds.add(event.id);
  assert.ok(eraIds.has(event.eraId), `Unknown eraId on causal event ${event.id}: ${event.eraId}`);
  assert.ok(Number.isFinite(event.year), `Invalid causal event year: ${event.id}`);
  const era = eras.find((candidate) => candidate.id === event.eraId);
  assert.ok(event.year >= era.startYear && event.year <= era.endYear,
    `Causal event ${event.id} falls outside its referenced era ${event.eraId}`);
  assert.ok(causalDirections.has(event.direction), `Invalid causal direction on ${event.id}`);
  assert.ok(event.title && event.summary && event.category, `Incomplete causal event: ${event.id}`);
  assert.ok(event.claimId && event.evidenceType, `Claim metadata missing on ${event.id}`);
  assert.ok((event.sourceIds || []).some((sourceId) => sourceId !== "atlas-methodology"),
    `Causal event needs historical evidence beyond project methodology: ${event.id}`);
  for (const field of ["causes", "mechanisms", "consequences"]) {
    assert.ok(Array.isArray(event[field]) && event[field].length > 0, `${field} missing on ${event.id}`);
  }
}

for (const era of eras) {
  const eraCausalEvents = causalEvents.filter((event) => event.eraId === era.id);
  assert.ok(eraCausalEvents.length >= 4, `Era needs at least four causal records: ${era.id}`);
  assert.ok(eraCausalEvents.some((event) => event.direction === "transition"),
    `Era needs a transition causal record: ${era.id}`);
}

let coordinateCount = 0;
function validateCoordinates(value, path = "atlas") {
  if (Array.isArray(value)) {
    if (value.length === 2 && value.every(Number.isFinite)) {
      coordinateCount += 1;
      assert.ok(value[0] >= -90 && value[0] <= 90, `Invalid latitude at ${path}`);
      assert.ok(value[1] >= -180 && value[1] <= 180, `Invalid longitude at ${path}`);
    }
    value.forEach((item, index) => validateCoordinates(item, `${path}[${index}]`));
  } else if (value && typeof value === "object") {
    Object.entries(value).forEach(([key, item]) => validateCoordinates(item, `${path}.${key}`));
  }
}

validateCoordinates({ eras, routes, events, causalEvents, dalrymple });
assert.ok(coordinateCount > 0, "No coordinate pairs were found");

function validateSourceReferences(value, path = "atlas") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => validateSourceReferences(item, `${path}[${index}]`));
  } else if (value && typeof value === "object") {
    if (Array.isArray(value.sourceIds)) {
      value.sourceIds.forEach((sourceId) => {
        assert.ok(sourceIds.has(sourceId), `Unknown source id at ${path}: ${sourceId}`);
      });
    }
    Object.entries(value).forEach(([key, item]) => validateSourceReferences(item, `${path}.${key}`));
  }
}

validateSourceReferences({ eras, routes, events, causalEvents, learning, dalrymple });

console.log(`Atlas data valid: ${eras.length} eras, ${events.length} events, ${causalEvents.length} causal explanations, ${(learning.relations || []).length} explicit connections, ${(learning.primarySources || []).length} source labs, ${sources.length} sources, ${coordinateCount} coordinate pairs.`);
