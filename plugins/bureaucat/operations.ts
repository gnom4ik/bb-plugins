import catalog from "./operations.json";
import { z } from "zod";
export const operations = catalog;
export const apiInput = z.object({
  operation: z.string().max(100),
  params: z.record(z.string(), z.json()).default({}),
  confirm: z.boolean().default(false),
});
export type ApiInput = z.infer<typeof apiInput>;
export const apiOutput = z.object({ data: z.json() });
export function apiArgs(input: ApiInput): string[] {
  const r = apiInput.parse(input);
  const operation = operations.find((o) => o.name === r.operation);
  if (!operation) throw new Error("Unknown Bureaucat operation.");
  if (operation.write && !r.confirm)
    throw new Error("Confirm this change before applying it.");
  for (const key of Object.keys(r.params)) {
    if (!operation.params.some((p) => p.name === key))
      throw new Error(`Unknown parameter: ${key}`);
  }
  const args = operation.write
    ? ["--yes", "api", operation.name]
    : ["api", operation.name];
  for (const p of operation.params) {
    const value = r.params[p.name];
    if (value === undefined) {
      if (p.required) throw new Error(`Required parameter: ${p.name}`);
      continue;
    }
    const schema =
      p.type === "integer"
        ? z.number().int()
        : p.type === "boolean"
          ? z.boolean()
          : p.type === "string[]"
            ? z.array(z.string().max(24000)).max(100)
            : p.type === "integer[]"
              ? z.array(z.number().int()).max(100)
              : p.type === "object[]"
                ? z.array(z.record(z.string(), z.json())).max(100)
                : p.type === "object"
                  ? z.record(z.string(), z.json())
                  : p.type === "string|null"
                    ? z.string().max(24000).nullable()
                    : z.string().max(24000);
    schema.parse(value);
    if ("enum" in p && p.enum && !p.enum.includes(String(value)))
      throw new Error(`Invalid ${p.name}`);
    if (
      ["page", "per_page", "limit", "task_number", "page_number"].includes(
        p.name,
      ) &&
      (Number(value) < 1 ||
        Number(value) > (p.name === "per_page" ? 100 : 100000))
    )
      throw new Error(`Invalid ${p.name}`);
    const flag = "--" + p.name.replaceAll("_", "-");
    if (p.type === "boolean") args.push(`${flag}=${value}`);
    else if (p.type === "object" || p.type === "object[]")
      args.push(flag, JSON.stringify(value));
    else if (Array.isArray(value))
      for (const item of value) args.push(flag, String(item));
    else args.push(flag, value === null ? "null" : String(value));
  }
  if (JSON.stringify(args).length > 100000)
    throw new Error("Request is too large.");
  return args;
}
