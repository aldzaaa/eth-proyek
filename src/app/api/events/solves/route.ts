import { NextRequest } from "next/server";
import { solveEventEmitter, type LiveSolveEvent, type LiveAuditEvent } from "@/lib/events";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    start(controller) {
      const onSolve = (event: LiveSolveEvent) => {
        try {
          const data = `event: solve\ndata: ${JSON.stringify(event)}\n\n`;
          controller.enqueue(encoder.encode(data));
        } catch {
          // Stream might be closed
        }
      };

      const onAudit = (event: LiveAuditEvent) => {
        try {
          const data = `event: audit\ndata: ${JSON.stringify(event)}\n\n`;
          controller.enqueue(encoder.encode(data));
        } catch {
          // Stream might be closed
        }
      };

      solveEventEmitter.on("solve", onSolve);
      solveEventEmitter.on("audit", onAudit);

      // Keep connection alive with periodic comment pings every 15 seconds
      const pingInterval = setInterval(() => {
        try {
          controller.enqueue(encoder.encode(": keep-alive\n\n"));
        } catch {
          clearInterval(pingInterval);
        }
      }, 15000);

      req.signal.addEventListener("abort", () => {
        clearInterval(pingInterval);
        solveEventEmitter.off("solve", onSolve);
        solveEventEmitter.off("audit", onAudit);
        try {
          controller.close();
        } catch {}
      });
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
