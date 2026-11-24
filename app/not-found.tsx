import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";

// The root layout renders no <main> or footer (the route groups do), so the 404 page adds its own.
export default function NotFound() {
  return (
    <>
      <main id="main" className="container">
        <h1>Page not found</h1>
        <p>
          This page doesn&rsquo;t exist. Go to the <Link href="/">home page</Link> or see all{" "}
          <Link href="/programmes">programmes</Link>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
