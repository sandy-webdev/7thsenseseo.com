import { createFileRoute } from "@tanstack/react-router";
import { pageHead, PageIntro, OrderButton } from "@/components/website";
import { ChartNoAxesCombined, Crosshair, ClipboardCheck } from "lucide-react";
export const Route = createFileRoute("/case-studies")({
  head: () =>
    pageHead(
      "Case Studies",
      "Our approach to measuring link-building campaigns. Ask 7th Sense SEO for available campaign examples and reporting.",
    ),
  component: Cases,
});
function Cases() {
  return (
    <>
      <PageIntro
        eyebrow="PROOF OVER PROMISES"
        title="The story behind the strategy."
        text="Meaningful results need context. Here’s what to look at when evaluating a link-building campaign."
      />
      <section className="container editorial-section">
        <div className="notice-card">
          <div className="eyebrow">A NOTE ON RESULTS</div>
          <h2>Real data. Not made-up wins.</h2>
          <p>
            Verified client case studies have not yet been published here. Ask us on BlackHatWorld
            about available examples, campaign context and reporting before you order.
          </p>
          <OrderButton>Ask about campaign examples</OrderButton>
        </div>
        <div className="measure-grid">
          {[
            [
              Crosshair,
              "The starting point",
              "The niche, target pages, competition and existing link profile.",
            ],
            [
              ClipboardCheck,
              "The placement strategy",
              "The service mix, relevance, anchor choices and campaign timeline.",
            ],
            [
              ChartNoAxesCombined,
              "The full picture",
              "Changes in visibility and traffic, alongside other work done on the site.",
            ],
          ].map(([Icon, title, text]) => {
            const MeasureIcon = Icon as typeof Crosshair;
            return (
              <article key={String(title)}>
                <MeasureIcon size={28} />
                <h3>{String(title)}</h3>
                <p>{String(text)}</p>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
