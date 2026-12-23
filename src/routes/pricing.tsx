import { createFileRoute } from "@tanstack/react-router";
import { pageHead, PageIntro, services, OrderButton, CheckLine } from "@/components/website";
export const Route = createFileRoute("/pricing")({
  head: () =>
    pageHead(
      "Packages & Pricing",
      "Explore 7th Sense SEO link-building, GEO, AEO audit and ChatGPT rank-building services. Contact us for current pricing.",
    ),
  component: Pricing,
});
function Pricing() {
  return (
    <>
      <PageIntro
        eyebrow="THE RIGHT MIX. THE RIGHT BUDGET."
        title="Built around your campaign."
        text="Choose your starting point. Confirm current inventory, quantities and package pricing directly on BlackHatWorld."
      />
      <section className="container pricing-grid">
        {services.map((s) => (
          <article className="pricing-card" key={s.slug}>
            <s.icon size={26} />
            <h2>{s.name}</h2>
            <span className="pricing-spec">{s.spec}</span>
            <div className="price">
              <strong className="quote-price">Let’s talk pricing</strong>
            </div>
            <CheckLine>Discuss your goals and service fit</CheckLine>
            <CheckLine>Confirm available options</CheckLine>
            <CheckLine>Agree your scope before ordering</CheckLine>
            <OrderButton>Get current pricing</OrderButton>
          </article>
        ))}
      </section>
      <div className="container content-note">
        Package totals and delivery terms are confirmed before you order. Contact 7th Sense for
        current service and package pricing.
      </div>
    </>
  );
}
