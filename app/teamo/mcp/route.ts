// A small MCP server (Streamable HTTP, JSON answers): two read-only tools over proofs.json.
import proofs from "../../../public/teamo/proofs.json";

const VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26"];
const TOOLS = [
  { name: "read_job_offer", description: "List the lines of the Teamo job offer.", inputSchema: { type: "object", properties: {} } },
  {
    name: "find_proof",
    description: "Find David's honest proof for one need in the job offer.",
    inputSchema: { type: "object", required: ["need"], properties: { need: { type: "string", maxLength: 200 } } },
  },
];
type Json = Record<string, unknown>;
const isObject = (v: unknown): v is Json => typeof v === "object" && v !== null && !Array.isArray(v);

/** Best match by shared words. No match means no proof: never guess. */
function findProof(need: string) {
  const asked = new Set(need.toLowerCase().match(/[a-z]+/g) ?? []);
  let best = proofs[0], top = 0;
  for (const p of proofs) {
    const score = p.words.filter((w) => asked.has(w)).length + (need === p.line ? 10 : 0);
    if (score > top) [best, top] = [p, score];
  }
  if (!top) return { level: "No proof", line: need, proof: "I have no proof for this, so I will not pretend." };
  return { id: best.id, line: best.line, level: best.level, proof: best.proof };
}

/** One JSON-RPC message in, one answer out (null for a notification). */
function handle(msg: unknown) {
  if (!isObject(msg) || msg.jsonrpc !== "2.0" || typeof msg.method !== "string")
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid request" } };
  if (!("id" in msg)) return null;
  const ok = (result: Json) => ({ jsonrpc: "2.0", id: msg.id, result });
  const fail = (code: number, message: string) => ({ jsonrpc: "2.0", id: msg.id, error: { code, message } });
  const params = isObject(msg.params) ? msg.params : {};
  switch (msg.method) {
    case "initialize": {
      const asked = String(params.protocolVersion);
      return ok({
        protocolVersion: VERSIONS.includes(asked) ? asked : VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "teamo-offer", version: "1.0.0" },
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: TOOLS });
    case "tools/call": {
      let out: Json;
      if (params.name === "read_job_offer") out = { lines: proofs.map(({ id, part, line }) => ({ id, part, line })) };
      else if (params.name === "find_proof") {
        const need = isObject(params.arguments) ? params.arguments.need : undefined;
        if (typeof need !== "string" || !need.trim() || need.length > 200)
          return ok({ content: [{ type: "text", text: "'need' must be a text of 1 to 200 characters" }], isError: true });
        out = findProof(need.trim());
      } else return fail(-32602, "Unknown tool");
      return ok({ content: [{ type: "text", text: JSON.stringify(out) }], structuredContent: out });
    }
    default:
      return fail(-32601, "Method not found");
  }
}

export async function POST(request: Request) {
  // Only this site's own pages, or a client that is not a web page.
  const origin = request.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== request.headers.get("host")) return new Response(null, { status: 403 });
  const body = await request.text();
  if (body.length > 20_000) return new Response(null, { status: 413 });
  let msg: unknown;
  try {
    msg = JSON.parse(body);
  } catch {
    return Response.json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  const answer = handle(msg);
  return answer ? Response.json(answer) : new Response(null, { status: 202 });
}
