export const dynamic = "force-static";

export async function GET() {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID?.replace("ca-", "");
  const publisherId = process.env.ADSENSE_PUBLISHER_ID ?? adsenseId;
  const body = publisherId
    ? `google.com, pub-${publisherId}, DIRECT, f08c47fec0942fa0`
    : "# No ads configured. Set ADSENSE_PUBLISHER_ID or NEXT_PUBLIC_ADSENSE_ID.";
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}