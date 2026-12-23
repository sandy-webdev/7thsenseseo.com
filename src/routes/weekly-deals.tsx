import { createFileRoute } from "@tanstack/react-router";
import { pageHead, PageIntro, OrderButton, ServiceCards } from "@/components/website";
import { Tag } from "lucide-react";
export const Route = createFileRoute("/weekly-deals")({
  head: () =>
    pageHead(
      "Weekly Deals",
      "Check current 7th Sense SEO link-building deals directly on BlackHatWorld. Confirm live offers and availability before ordering.",
    ),
  component: Deals,
});
function Deals() {
  return (
    <>
      <PageIntro
        eyebrow="A SMARTER NEXT MOVE"
        title="Keep an eye on the upside."
        text="Explore weekly link-building opportunities. Live offers and availability are confirmed directly on BlackHatWorld."
      />
      <section className="container editorial-section">
        <div className="deal-banner">
          <div>
            <span className="deal-badge">
              <Tag size={15} /> WEEKLY DEALS
            </span>
            <h2>Ask what’s on offer this week.</h2>
            <p>
              No active coupon has been confirmed for this page. Get current offers directly from
              7th Sense before placing your order.
            </p>
          </div>
          <OrderButton>Check current deals</OrderButton>
        </div>
        <div className="section-heading">
          <h2>Find your next opportunity.</h2>
        </div>
        <ServiceCards />
      </section>
    </>
  );
}
