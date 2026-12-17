import { SiteFooter, SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader section="compare" current="" />
      <main id="content" tabIndex={-1}>
        <h1>Page not found</h1>
        <p>
          That page doesn&apos;t exist. <a href="/">Go to the home page</a>.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
