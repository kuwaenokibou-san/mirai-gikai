import { describe, expect, it } from "vitest";
import { resolveSessionId, sessionIdToHash } from "./session-hash";

const ids = ["r8-rinji1", "r8-3", "r8-6", "r8-9", "r8-12"];

describe("sessionIdToHash", () => {
  it("session- をつける", () => {
    expect(sessionIdToHash("r8-3")).toBe("session-r8-3");
  });
});

describe("resolveSessionId", () => {
  it("#つきのハッシュから会期IDを取り出す", () => {
    expect(resolveSessionId("#session-r8-6", ids, "r8-9")).toBe("r8-6");
  });

  it("#なしでも読める", () => {
    expect(resolveSessionId("session-r8-rinji1", ids, "r8-9")).toBe(
      "r8-rinji1"
    );
  });

  it("空・関係ないハッシュ・知らないIDなら既定の会期にする", () => {
    expect(resolveSessionId("", ids, "r8-9")).toBe("r8-9");
    expect(resolveSessionId("#members", ids, "r8-9")).toBe("r8-9");
    expect(resolveSessionId("#session-r7-3", ids, "r8-9")).toBe("r8-9");
  });
});
