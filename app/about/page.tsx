import { HALALSG_BASE } from "@/lib/muis";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Humble Halal",
  description: "Humble Halal publishes practical halal food and Muslim life guides for readers in Singapore.",
  path: "/about",
});

export default function Page() {
  return (
    <div className="screen-in hh-page">
      <section className="seo-hero hh-pattern"><div className="hh-wrap">
        <h1>Useful guidance for Muslim life in Singapore.</h1>
        <p className="muted">We publish practical guides about halal food, everyday questions and local Muslim life.</p>
      </div></section>
      <div className="hh-wrap hh-section press-copy" style={{ maxWidth: 800 }}>
        <h2>How to use our guides</h2>
        <p>Our articles are a starting point. Restaurants, ingredients and certification can change. Check the latest details with the business and the relevant official source before relying on a recommendation.</p>
        <p>Humble Halal does not issue halal certification.</p>
        <h2 id="checks">How we check outlets</h2>
        <p>Look for the branch name, address and unit number. When a guide gives a MUIS directory check date, it describes the listing we found for that location on that day. A restaurant can change operators, move or renew its certificate.</p>
        <p>For a current check, match the exact branch in the <a className="link-inline" href={HALALSG_BASE}>MUIS HalalSG directory</a>. You can also scan the QR code on the certificate at the outlet. Muslim ownership alone does not establish certification.</p>
        <h2 id="team">The Humble Halal Team</h2>
        <p>Our guides cover places to eat, Muslim life and everyday questions in Singapore. A directory check is separate from a visit. We identify illustrations in the credits so readers can distinguish them from photographs taken at a location.</p>
        <h2>Corrections</h2>
        <p>Seen a different name on the sign or a change in certification? Send the guide link, branch and unit number through our <Link className="link-inline" href="/contact">contact form</Link>. Include a source or the date you noticed the change.</p>
        <div className="flex g10 wrap" style={{ marginTop: 24 }}>
          <Link className="btn btn-primary" href="/blog">Browse guides</Link>
        </div>
      </div>
    </div>
  );
}
