// Thin wrapper over Surge's script API ($request, $response, $notification, $done).

declare const $request: { url: string; method: string; headers: Record<string, string>; body?: Uint8Array };
declare const $response: { status: number; headers: Record<string, string>; body?: Uint8Array } | undefined;
declare const $notification: { post(title: string, subtitle: string, body: string, options?: object): void };
declare const $done: (result?: object) => void;

class SurgeEnv {
  get request() {
    return $request;
  }

  get response() {
    return $response;
  }

  notify(title: string, subtitle = "", body = ""): void {
    $notification.post(title, subtitle, body, {});
  }

  /** Surge's binary-body-mode exposes and accepts bytes under `body`. */
  doneWithBody(body: Uint8Array): void {
    $done({ body });
  }

  doneWithHeaders(headers: Record<string, string>): void {
    $done({ headers });
  }

  /** Lets the request or response pass through unchanged. */
  exit(): void {
    $done({});
  }
}

export const env = new SurgeEnv();
