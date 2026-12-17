// Thin wrapper over Surge's script API ($request, $response, $persistentStore, $done).

declare const $request: { url: string; headers: Record<string, string>; body?: Uint8Array };
declare const $response: { headers: Record<string, string>; body?: Uint8Array } | undefined;
declare const $argument: unknown;
declare const $persistentStore: { read(key: string): string | null; write(value: string, key: string): boolean };
declare const $notification: { post(title: string, subtitle: string, body: string, options?: object): void };
declare const $done: (result?: object) => void;

export type DoneResult = { headers?: Record<string, string>; bodyBytes?: Uint8Array };

class SurgeEnv {
  get request() {
    return $request;
  }

  get response() {
    return $response;
  }

  getJSON<T>(key: string): T | undefined {
    const raw = $persistentStore.read(key);
    return raw ? JSON.parse(raw) : undefined;
  }

  setJSON(value: unknown, key: string): void {
    $persistentStore.write(JSON.stringify(value), key);
  }

  notify(title: string, subtitle = "", body = ""): void {
    $notification.post(title, subtitle, body, {});
  }

  /** Surge's binary-body-mode exposes and accepts bytes under `body`. */
  done({ bodyBytes, ...rest }: DoneResult): void {
    $done(bodyBytes ? { ...rest, body: bodyBytes } : rest);
  }

  /** Lets the request or response pass through unchanged. */
  exit(): void {
    $done({});
  }

  /** Raw $done for results that are not a body/header patch, e.g. a redirect or a synthetic response. */
  rawDone(result: object): void {
    $done(result);
  }

  /** Surge passes module arguments as a JSON string; an unsubstituted "{{{name}}}" means no arguments. */
  readArguments<T extends object>(defaults: T): T {
    if (typeof $argument === "string" && !$argument.includes("{{{")) {
      Object.assign(defaults, JSON.parse($argument));
    }
    return defaults;
  }
}

export const env = new SurgeEnv();
