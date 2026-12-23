import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import {
  services,
  pageHead,
  PageIntro,
  OrderButton,
  CheckLine,
  BottomCTA,
} from "@/components/website";
export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const service = services.find((s) => s.slug === loaderData?.slug);
    return pageHead(
      service?.name ?? "Service not found",
      service?.description ?? "Explore 7th Sense SEO link-building services.",
    );
  },
  component: Service,
  notFoundComponent: () => (
    <PageIntro
      eyebrow="SERVICE NOT FOUND"
      title="Let’s find the right link."
      text="Explore our home page for all seven services."
    />
  ),
  errorComponent: () => (
    <PageIntro
      eyebrow="PLEASE TRY AGAIN"
      title="This service couldn’t load."
      text="Refresh the page to try again."
    />
  ),
});
function Service() {
  const { slug } = Route.useLoaderData();
  const service = services.find((s) => s.slug === slug)!;
  return (
    <>
      <PageIntro eyebrow={service.label} title={service.name} text={service.description} />
      <section className="container detail-grid">
        <div className="detail-content">
          <h2>A placement with a purpose.</h2>
          <p>{service.detail}</p>
          <h3>Let’s shape your order</h3>
          <CheckLine>Share your niche and target URLs</CheckLine>
          <CheckLine>Discuss priorities, deliverables and availability</CheckLine>
          <CheckLine>Confirm the scope and price before ordering</CheckLine>
          <p className="disclaimer">
            Search visibility depends on many factors. Link placements do not guarantee rankings,
            traffic or AI citations.
          </p>
          <Link to="/pricing" className="text-link">
            Explore packages & pricing →
          </Link>
        </div>
        <aside className="order-card">
          <service.icon size={32} />
          <div className="eyebrow">{service.spec}</div>
          <h2>Make your next move.</h2>
          <p>
            Get current availability and order details directly from 7th Sense on BlackHatWorld.
          </p>
          <OrderButton />
          <small>Opens our BlackHatWorld profile</small>
        </aside>
      </section>
      <BottomCTA />
    </>
  );
}
