/* In-body editorial figure — breaks wider than the reading column, with caption.
   Server component; reuses the unoptimized-Unsplash helper (Vercel 402 dodge). */
import Image from "next/image";
import { isUnoptimizedImageSrc } from "@/lib/img";

/** Link plain-text source and licence URLs stored by the article editor. */
export function ImageCredit({ text }: { text: string }) {
  const credit = text.replace(/\b(?:Source|Licence|License):?\s+(?=https?:\/\/)/gi, "");
  return credit.split(/(https?:\/\/[^\s<>]+)/).map((part, index) => {
    if (!/^https?:\/\//.test(part)) return part;
    const href = part.replace(/[.,;]+$/, "");
    let host: string;
    try { host = new URL(href).hostname; } catch { return part; }
    const label = host === "creativecommons.org" ? "Licence" : host === "commons.wikimedia.org" ? "Original file" : host;
    return <span key={index}><a href={href}>{label}</a>{part.slice(href.length)}</span>;
  });
}

export function ArticleFigure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="article-fig">
      <a className="media" href={src} aria-label={`Open full-size image: ${alt}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width:760px) 100vw, 960px"
          unoptimized={isUnoptimizedImageSrc(src)}
        />
      </a>
      <figcaption>{caption && <ImageCredit text={caption} />} <a href={src}>View full size</a></figcaption>
    </figure>
  );
}
