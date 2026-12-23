import { SiteFooter, SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="content" tabIndex={-1}>
        <section aria-labelledby="not-found">
          <h1 id="not-found">Page not found</h1>
          <p>
            That page doesn&apos;t exist. <a href="/">Go to the home page</a>.
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
