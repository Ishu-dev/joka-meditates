// GET with header "Authorization: Bearer <POLL_ADMIN_TOKEN>": every answer for the
// poll, emails included, for the club president's own use. Without the token (or
// when the variable is not set) the route answers 404 as if it did not exist.
// Optional ?pick=<option id> keeps only the people who ticked that option.

import crypto from "node:crypto";
import { getPoll } from "@/data/polls";
import { listVotes } from "@/lib/poll-store";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };

function authorised(request) {
  const secret = process.env.POLL_ADMIN_TOKEN || "";
  const given = (request.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  if (secret.length < 24 || !given) return false;
  const a = crypto.createHash("sha256").update(secret).digest();
  const b = crypto.createHash("sha256").update(given).digest();
  return crypto.timingSafeEqual(a, b);
}

export async function GET(request, { params }) {
  if (!authorised(request)) return new Response("Not found", { status: 404, headers });
  const poll = getPoll(params.id);
  if (!poll) return Response.json({ error: "No such poll." }, { status: 404, headers });
  const pick = new URL(request.url).searchParams.get("pick");
  let votes = await listVotes(params.id);
  if (pick) votes = votes.filter((v) => Array.isArray(v.picks) && v.picks.includes(pick));
  return Response.json({ count: votes.length, votes }, { headers });
}
