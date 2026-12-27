const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const github = path.join(__dirname, "..", ".github");
const ruleset = (name) =>
  JSON.parse(fs.readFileSync(path.join(github, "rulesets", name), "utf8"));
const workflows = fs
  .readdirSync(path.join(github, "workflows"))
  .map((name) => fs.readFileSync(path.join(github, "workflows", name), "utf8"))
  .map((text) => text.replaceAll("\r\n", "\n"));

test("nobody can write to main without a pull request", () => {
  const rules = ruleset("1-main.json");
  assert.equal(rules.enforcement, "active");
  assert.deepEqual(rules.conditions.ref_name.include, ["~DEFAULT_BRANCH"]);
  assert.deepEqual(rules.bypass_actors, []);
  assert.deepEqual(rules.rules.map((rule) => rule.type).sort(), [
    "deletion",
    "non_fast_forward",
    "pull_request",
  ]);
});

test("the check that main asks for exists", () => {
  const [rule] = ruleset("2-tests.json").rules;
  const checks = rule.parameters.required_status_checks.map((x) => x.context);
  assert.deepEqual(checks, ["tests-ok"]);
  for (const check of checks)
    assert.ok(workflows.some((text) => text.includes(`    name: ${check}\n`)));
});

test("a stranger's pull request gets no secret and no write access", () => {
  for (const text of workflows) {
    assert.doesNotMatch(text, /pull_request_target|workflow_run|secrets\./);
    assert.match(text, /^permissions:\n  contents: read\n/m);
    assert.doesNotMatch(text, /: write\b/);
    for (const [, action] of text.matchAll(/uses: (\S+)/g))
      assert.match(action, /@[0-9a-f]{40}$/);
  }
});
