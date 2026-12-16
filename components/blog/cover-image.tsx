import "server-only";
import Image from "next/image";
import { isUnoptimizedImageSrc } from "@/lib/img";

// The publication build passes a map of successfully created copies to static
// rendering. Development and runtime renders can always use the original.
const media: Record<string, Partial<Record<384 | 560 | 800, string>>> = JSON.parse(
  process.env.HH_GUIDE_MEDIA || "{}",
);

export function CoverImage({
  src,
  alt,
  sizes,
  lead = false,
  compact = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  lead?: boolean;
  compact?: boolean;
}) {
  const copies = media[src];
  const small = copies?.[384];
  const mobile = copies?.[560];
  const medium = copies?.[800];
  return (
    <>
      {lead && !compact && mobile && (
        <link rel="preload" as="image" href={mobile} media="(max-width: 520px)" fetchPriority="high" />
      )}
      <picture>
        {compact && small && <source media="(max-width: 760px)" srcSet={small} />}
        {!compact && mobile && <source media="(max-width: 520px)" srcSet={mobile} />}
        {medium && <source media={compact ? undefined : "(max-width: 800px)"} srcSet={medium} />}
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          loading={lead ? "eager" : "lazy"}
          fetchPriority={lead ? "high" : "auto"}
          unoptimized={isUnoptimizedImageSrc(src)}
        />
      </picture>
    </>
  );
}
