// Only use images measured during this build. No probing files or remote URLs
// at request time. A missing entry never produces guessed dimensions or bytes.
export type PublicationMedia = { width: number; height: number; bytes: number; type: string };
const media: Record<string, PublicationMedia | undefined> = JSON.parse(process.env.HH_GUIDE_MEDIA || "{}");
export function publicationImage(path: string) {
  const m = media[path];
  if (!m || !m.type || !m.bytes || !m.width || !m.height) return;
  return { width: m.width, height: m.height, bytes: m.bytes, type: m.type };
}
