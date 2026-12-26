import cards from "./sharing-cards.json";
import type { BlogPost } from "./blog";
import { publicationImage } from "./publication-media";

/**
 * Use the full-size, credited Jewel photo already shown inside the Changi
 * article for sharing. Keep the Terminal 2 cover and all other editorial
 * choices intact. Accept an explicit CMS social override before any fallback.
 */
export function articlePreview(post: BlogPost) {
  // Artwork belongs to one credited photograph. An editor can replace the
  // cover or set socialImage without having to change the sharing manifest.
  if (!post.socialImage && Object.hasOwn(cards, post.slug)) {
    const card = cards[post.slug as keyof typeof cards];
    const image = `/blog/sharing/${post.slug}.png`;
    if (post.image === card.photo && publicationImage(image)?.width === 1200) {
      return { image, imageAlt: card.alt, alternate: undefined };
    }
  }
  const chosen = post.socialImage || post.image;
  if (post.slug === "prayer-rooms-changi-airport" &&
      chosen === "/blog/editorial/places/changi-terminal-two.webp" &&
      (publicationImage(chosen)?.width ?? Infinity) < 1200) {
    const figure = post.sections.find(s => s.image === "/blog/prayer-rooms-changi-airport.webp");
    if (figure?.image && figure.imageAlt && figure.caption &&
        (publicationImage(figure.image)?.width ?? 0) >= 1200) {
      return { image: figure.image, imageAlt: figure.imageAlt, alternate: figure.image };
    }
  }
  return {
    image: chosen || `/blog/${post.slug}/opengraph-image`,
    imageAlt: chosen === post.image ? post.imageAlt : undefined,
    alternate: undefined,
  };
}
