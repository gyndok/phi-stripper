import { describe, it, expect } from "vitest";
import { neutralizeMarkers } from "../../src/scrubber/markers";

describe("neutralizeMarkers", () => {
  it("leaves normal text alone", () => {
    expect(neutralizeMarkers("hello world")).toBe("hello world");
  });

  it("splits `{{` and `}}` so input cannot forge a marker", () => {
    expect(neutralizeMarkers("note {{NAME:fake}} here")).toBe(
      "note { {NAME:fake} } here",
    );
  });

  it("also splits `}}`", () => {
    expect(neutralizeMarkers("a}}b")).toBe("a} }b");
  });
});
