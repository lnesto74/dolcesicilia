"use client";

export function OnlineDot({ online }: { online: boolean }) {
  return (
    <span className="relative inline-flex h-2 w-2">
      {online && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ds-positive opacity-40" />
      )}
      <span
        className={`relative inline-flex h-2 w-2 rounded-full ${
          online ? "bg-ds-positive" : "bg-ds-muted"
        }`}
      />
    </span>
  );
}

export function StatusPill({
  id,
  online,
}: {
  id: string;
  online: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-ds-on-navy">
      <span className="tracking-wide">{id}</span>
      <OnlineDot online={online} />
      <span className={online ? "text-ds-positive" : "text-ds-muted"}>
        {online ? "Online" : "Offline"}
      </span>
    </div>
  );
}
