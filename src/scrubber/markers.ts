/** Prevent user input from forging internal `{{TYPE:raw}}` markers. */
export function neutralizeMarkers(text: string): string {
  return text.replace(/\{\{/g, "{ {").replace(/\}\}/g, "} }");
}

/** Serialized marker used between passes. Raw value is escaped of `}}`. */
export function makeMarker(type: string, raw: string): string {
  const safeRaw = raw.replace(/\}\}/g, "} }");
  return `{{${type}:${safeRaw}}}`;
}

/** Matches a complete marker, capturing TYPE in group 1 and raw in group 2. */
export const MARKER_RE = /\{\{([A-Z]+):((?:(?!\}\}).)*?)\}\}/g;
