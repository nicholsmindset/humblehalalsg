import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hh-wrap hh-section">
      <h1>Page not found</h1>
      <p>This page may have moved or been retired.</p>
      <Link className="btn btn-primary" href="/blog">Browse the blog</Link>
    </section>
  );
}
