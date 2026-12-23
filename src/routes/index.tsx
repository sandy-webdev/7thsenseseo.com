import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckLine,
  GrowthGraphic,
  OrderButton,
  ServiceCards,
  BottomCTA,
  pageHead,
} from "@/components/website";
import { ShieldCheck, Crosshair, MessageSquare, Layers } from "lucide-react";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Link Building With a Competitive Edge",
      "Niche edits, elite guest posts, casino links, GEO prompt ranking, AEO audits and ChatGPT rank building for BlackHatWorld clients.",
    ),
  component: Home,
});
function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> YOUR NEXT COMPETITIVE EDGE
            </div>
            <h1>The 7th Sense of SEO, AEO &amp; GEO</h1>
            <p>ONE STRATEGY. EVERY SEARCH EXPERIENCE.</p>
            <div className="hero-actions">
              <OrderButton>Explore your options</OrderButton>
              <Link to="/pricing" className="button button-outline">
                View Packages <ArrowRight size={17} />
              </Link>
            </div>
            <div className="hero-assurance">
              <CheckLine>Built for BHW clients</CheckLine>
              <CheckLine>Direct, personal service</CheckLine>
            </div>
          </div>
          <GrowthGraphic />
        </div>
        <div className="container hero-base">
          <span>THE 7TH SENSE ADVANTAGE</span>
          <span>
            Better placements. <i /> Smarter choices. <i /> No unnecessary noise.
          </span>
          <span className="scroll-hint">SCROLL TO EXPLORE ↓</span>
        </div>
      </section>
      <section className="trust-strip">
        <div className="container">
          <span className="trust-title">
            A stronger link profile.
            <br />
            <strong>From every angle.</strong>
          </span>
          <span>
            <ShieldCheck />
            Authority-first placements
          </span>
          <span>
            <Crosshair />
            Niche-relevant opportunities
          </span>
          <span>
            <Layers />A complete link-building mix
          </span>
          <span>
            <MessageSquare />
            Direct BHW communication
          </span>
        </div>
      </section>
      <section className="services-section container">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span /> BUILT FOR YOUR NEXT MOVE
            </div>
            <h2>Seven ways to get ahead.</h2>
          </div>
          <p>
            From established authority to the next era of search.
            <br />
            Pick the service that fits your strategy.
          </p>
        </div>
        <ServiceCards />
        <div className="services-note">
          <span>Not sure where to start? Let’s build the right mix for your niche.</span>
          <Link to="/contact">
            Talk to 7th Sense <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="why-section">
        <div className="container why-grid">
          <div>
            <div className="eyebrow">
              <span /> THE STRATEGY BEHIND THE LINKS
            </div>
            <h2>
              More intention.
              <br />
              Less guesswork.
            </h2>
            <p>
              A link is only as good as its fit. We bring your niche, goals and budget into the
              conversation — so you can make a more informed move.
            </p>
            <Link to="/about" className="text-link">
              Meet 7th Sense <ArrowUpRightLocal />
            </Link>
          </div>
          <div className="why-items">
            {[
              [
                "01",
                "Relevance over randomness",
                "Start with your niche and target pages, not a one-size-fits-all list.",
              ],
              [
                "02",
                "Options that fit your campaign",
                "Mix established content, fresh articles and specialist placements.",
              ],
              [
                "03",
                "A direct line to your link builder",
                "Discuss availability and order details directly on BlackHatWorld.",
              ],
            ].map(([n, title, text]) => (
              <div key={n}>
                <span>{n}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <BottomCTA />
    </>
  );
}
function ArrowUpRightLocal() {
  return <ArrowRight size={17} />;
}
