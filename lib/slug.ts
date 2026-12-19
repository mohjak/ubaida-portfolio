/** Turns a display name into a URL/id-safe slug: `"[Placeholder] TaskFlow!"` → `"placeholder-taskflow"`. */
export function slug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
