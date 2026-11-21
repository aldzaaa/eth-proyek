const WINDOW_MS = 60_000;
const MAX_FAILS_PER_IP = 30;

const ipFailTimestamps = new Map<string, number[]>();

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function pruneOldEntries(timestamps: number[], now: number): number[] {
  const cutoff = now - WINDOW_MS;
  return timestamps.filter((t) => t > cutoff);
}

export function isIpBurstLimited(ip: string, now: number = Date.now()): { limited: boolean; remainingSec: number } {
  if (!ip || ip === "unknown") return { limited: false, remainingSec: 0 };
  const stored = ipFailTimestamps.get(ip);
  if (!stored || stored.length === 0) return { limited: false, remainingSec: 0 };
  const pruned = pruneOldEntries(stored, now);
  ipFailTimestamps.set(ip, pruned);
  if (pruned.length >= MAX_FAILS_PER_IP) {
    const oldest = pruned[0];
    const remainingSec = Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));
    return { limited: true, remainingSec };
  }
  return { limited: false, remainingSec: 0 };
}

export function recordIpFail(ip: string, now: number = Date.now()): void {
  if (!ip || ip === "unknown") return;
  const stored = ipFailTimestamps.get(ip) ?? [];
  const pruned = pruneOldEntries(stored, now);
  pruned.push(now);
  ipFailTimestamps.set(ip, pruned);
}
