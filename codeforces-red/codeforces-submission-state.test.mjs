import assert from 'node:assert/strict';
import { classifyProblemSubmissionState, summarizeCodeforcesSubmissions } from './codeforces-submission-state.mjs';

const problem = (contestId, index) => ({ contestId, index });
const submission = (id, contestId, index, verdict) => ({ id, problem: problem(contestId, index), verdict });

const empty = summarizeCodeforcesSubmissions([]);
assert.equal(classifyProblemSubmissionState('1-A', empty, true), 'unsubmitted');
assert.equal(classifyProblemSubmissionState('1-A', empty, false), 'unknown');

const pending = summarizeCodeforcesSubmissions([
  submission(1, 10, 'A', 'TESTING'),
  { id: 2, problem: problem(10, 'B') },
]);
assert.ok(pending.submitted.has('10-A'), 'a TESTING submission is still a recorded submission');
assert.ok(pending.submitted.has('10-B'), 'a submission without a final verdict is still recorded');
assert.equal(pending.wrong.size, 0, 'pending submissions are not counted as failed verdicts');
assert.equal(classifyProblemSubmissionState('10-A', pending, true), 'attempted');

const attempted = summarizeCodeforcesSubmissions([
  submission(3, 20, 'A', 'WRONG_ANSWER'),
  submission(4, 20, 'A', 'TIME_LIMIT_EXCEEDED'),
  submission(5, 20, 'B', 'COMPILATION_ERROR'),
]);
assert.equal(classifyProblemSubmissionState('20-A', attempted, true), 'attempted');
assert.equal(attempted.wrong.get('20-A'), 2);
assert.equal(attempted.wrong.get('20-B'), 1);

const solved = summarizeCodeforcesSubmissions([
  submission(6, 30, 'A', 'WRONG_ANSWER'),
  submission(7, 30, 'A', 'OK'),
]);
assert.equal(classifyProblemSubmissionState('30-A', solved, true), 'solved');
assert.equal(solved.wrong.get('30-A'), 1, 'failed attempts remain available after an official Accepted verdict');

const rejudgedWrong = summarizeCodeforcesSubmissions([submission(8, 40, 'A', 'WRONG_ANSWER')]);
const rejudgedAccepted = summarizeCodeforcesSubmissions([submission(8, 40, 'A', 'OK')]);
assert.equal(classifyProblemSubmissionState('40-A', rejudgedWrong, true), 'attempted');
assert.equal(classifyProblemSubmissionState('40-A', rejudgedAccepted, true), 'solved', 'a fresh Codeforces snapshot reflects rejudging of the same submission ID');

const duplicate = summarizeCodeforcesSubmissions([
  submission(9, 50, 'A', 'OK'),
  submission(9, 50, 'A', 'WRONG_ANSWER'),
]);
assert.equal(duplicate.wrong.get('50-A'), undefined, 'overlapping pages do not double-count a submission ID');
assert.equal(classifyProblemSubmissionState('50-A', duplicate, true), 'solved');

const gym = summarizeCodeforcesSubmissions([submission(10, null, 'A', 'TESTING')]);
assert.ok(gym.submitted.has('gym-A'), 'gym/no-contestId records use the same composite-key fallback as the catalogue');

const malformed = summarizeCodeforcesSubmissions([null, {}, { problem: {} }, { problem: problem(1, '') }]);
assert.equal(malformed.submitted.size, 0, 'malformed problem identities are ignored');
assert.throws(() => summarizeCodeforcesSubmissions(null), /must be an array/);

console.log('Codeforces submission-state contracts passed.');
