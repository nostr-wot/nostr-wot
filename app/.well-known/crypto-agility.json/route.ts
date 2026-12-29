import declaration from "./declaration.json";

export const dynamic = "force-dynamic";

const DAY_MS = 86_400_000;
const iso = (value: number) => new Date(value).toISOString().replace(".000Z", "Z");

export function GET() {
  // Republish the declaration at UTC midnight. The inventory retains its original test dates.
  const day = Math.floor(Date.now() / DAY_MS) * DAY_MS;
  const manifest = {
    ...declaration,
    generatedAt: iso(day),
    expiresAt: iso(day + 30 * DAY_MS),
  };

  return new Response(JSON.stringify(manifest, null, 2) + "\n", {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
