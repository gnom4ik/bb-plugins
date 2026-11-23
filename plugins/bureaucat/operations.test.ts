import { test } from "node:test";
import assert from "node:assert/strict";
import { apiArgs, operations } from "./operations.js";
test("catalog includes each workspace feature and gates every write", () => {
  for (const name of [
    "list-pages",
    "list-cycles",
    "list-modules",
    "list-views",
    "list-project-members",
    "get-project-stats",
    "get-workflow",
    "update-project",
  ])
    assert.ok(operations.some((o) => o.name === name));
  for (const op of operations.filter((o) => o.write))
    assert.throws(
      () => apiArgs({ operation: op.name, params: {}, confirm: false }),
      /Confirm/,
    );
});
test("API only permits catalog operations and parameters", () => {
  assert.throws(
    () => apiArgs({ operation: "shell", params: {}, confirm: false }),
    /Unknown/,
  );
  assert.throws(
    () =>
      apiArgs({
        operation: "list-pages",
        params: { project_key: "DEV", token: "secret" },
        confirm: false,
      }),
    /Unknown parameter/,
  );
  assert.throws(
    () => apiArgs({ operation: "list-pages", params: {}, confirm: false }),
    /Required/,
  );
  assert.throws(
    () =>
      apiArgs({
        operation: "list-cycles",
        params: { project_key: "DEV", per_page: 101 },
        confirm: false,
      }),
    /Invalid per_page/,
  );
});
test("API converts typed values into argument arrays, including false and nested JSON", () => {
  assert.deepEqual(
    apiArgs({
      operation: "set-workflow-enabled",
      params: { project_key: "DEV", enabled: false },
      confirm: true,
    }),
    [
      "--yes",
      "api",
      "set-workflow-enabled",
      "--project-key",
      "DEV",
      "--enabled=false",
    ],
  );
  assert.deepEqual(
    apiArgs({
      operation: "create-page",
      params: {
        project_key: "DEV",
        title: "$(do not execute)",
        content: "line 1\nline 2",
      },
      confirm: true,
    }),
    [
      "--yes",
      "api",
      "create-page",
      "--project-key",
      "DEV",
      "--title",
      "$(do not execute)",
      "--content",
      "line 1\nline 2",
    ],
  );
  assert.throws(
    () =>
      apiArgs({
        operation: "update-project-member-role",
        params: { project_key: "DEV", user_id: "u", role: "owner" },
        confirm: true,
      }),
    /Invalid role/,
  );
});
