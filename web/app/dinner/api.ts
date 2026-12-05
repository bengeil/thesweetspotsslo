const api = process.env.NEXT_PUBLIC_DINNER_API_URL?.replace(/\/$/, "") ||
  (process.env.NODE_ENV === "development" ? "/dinner-api" : "");
export const googleRsvpUrl = process.env.NEXT_PUBLIC_DINNER_GOOGLE_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://script.google.com/macros/s/AKfycbwFGcAHl5ndTfPtaBtIhorpQHls9TTFUaY6V9TAh8QNNNrzX7_yfWg3zNzzTmNgcCi9/exec"
    : "");

export async function saveDinnerRsvp(payload: {
  id: string;
  name: string;
  answer: "yes" | "no";
  plusOne: boolean;
  bringDish: string | null;
}) {
  if (!googleRsvpUrl) {
    const response = await dinnerRequest("/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error("Could not save RSVP.");
    return;
  }

  const url = new URL(googleRsvpUrl);
  if (url.origin !== "https://script.google.com") throw new Error("Invalid RSVP bridge URL.");
  const requestId = crypto.randomUUID();
  url.searchParams.set("requestId", requestId);
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "RSVP submission";
  frame.src = url.href;

  await new Promise<void>((resolve, reject) => {
    let bridge: MessageEventSource | null = null;
    const timer = window.setTimeout(() => finish(false), 45_000);

    function finish(ok: boolean) {
      window.clearTimeout(timer);
      window.removeEventListener("message", receive);
      frame.remove();
      if (ok) resolve();
      else reject(new Error("Could not confirm RSVP save."));
    }

    function receive(event: MessageEvent) {
      const host = event.origin.startsWith("https://") ? new URL(event.origin).hostname : "";
      if (host !== "script.google.com" && !host.endsWith("-script.googleusercontent.com")) return;
      if (event.data?.requestId !== requestId || !event.source) return;
      if (event.data.type === "dinner-ready" && !bridge) {
        bridge = event.source;
        (bridge as Window).postMessage({ type: "dinner-rsvp", requestId, payload }, event.origin);
      } else if (event.data.type === "dinner-result" && event.source === bridge) {
        finish(event.data.ok === true);
      }
    }

    window.addEventListener("message", receive);
    document.body.append(frame);
  });
}

export function dinnerRequest(path: string, options?: RequestInit) {
  if (!api) throw new Error("Dinner RSVP service is unavailable.");
  const suffix = api === "/dinner-api" ? "/" : "";
  return fetch(api + path + suffix, options);
}
