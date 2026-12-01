const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;

export function AdSlot({ slot }: { slot: string }) {
  if (!adsenseId) return null;
  return (
    <div className="my-8 flex min-h-[90px] items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900/30">
      {/* Reserved slot — enable with NEXT_PUBLIC_ADSENSE_ID */}
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adsenseId}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}