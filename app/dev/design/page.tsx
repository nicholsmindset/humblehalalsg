import { allBlogPosts } from "@/lib/cms-blog";
import { BlogCard } from "@/components/blog/blog-card";
import { GuideStops } from "@/components/blog/guide-stops";
import { TrustMark, type MarkStatus } from "@/components/blog/trust-mark";
import { HALALSG_BASE } from "@/lib/muis";
import "../../../styles/blog.css";

// scripts/build-publication.mjs excludes app/dev from every public build.
export const metadata = { title: "Publication design samples", robots: { index: false, follow: false } };
const marks: MarkStatus[] = ["muis", "muslim-owned", "admin-verified", "self-declared"];
export default async function Design() {
  const sample = (await allBlogPosts()).find((p) => p.slug === "bedok-mall-halal-food");
  return (
    <div className="hh-wrap hh-section" style={{ display: "grid", gap: 22, maxWidth: 820 }}>
      <h1>Publication design samples</h1>
      <p>Development only. The following symbols demonstrate the interface. No outlet is being rated.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
        {["tile", "surface", "ink", "teal", "press", "petal", "rule", "steel", "gold", "sambal"].map(
          (name) => (
            <div key={name}>
              <div
                style={{
                  height: 34,
                  width: 70,
                  border: "1px solid var(--rule)",
                  background:
                    name === "gold" ? "#89590d" : name === "surface" ? "#fff" : "var(--" + name + ")",
                }}
              />
              {name}
            </div>
          ),
        )}
      </div>
      {marks.map((status) => (
        <div key={status} style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <TrustMark status={status} compact />
          <TrustMark status={status} />
        </div>
      ))}
      <div data-unknown>
        <TrustMark />
      </div>
      <a className="btn btn-primary" href={HALALSG_BASE}>
        Verify certification on MUIS HalalSG
      </a>
      <h2>Type sizes</h2>
      {[14, 16, 18, 20, 26, 34, 44].map((size) => (
        <div key={size} style={{ fontSize: size, fontWeight: size >= 20 ? 700 : 400 }}>
          {size} px Singapore
        </div>
      ))}
      {sample && (
        <>
          <h2>Published guide</h2>
          <BlogCard post={sample} />
          <GuideStops post={sample} />
        </>
      )}
    </div>
  );
}
