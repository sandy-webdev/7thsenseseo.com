import { createFileRoute } from "@tanstack/react-router";
import { pageHead, PageIntro, CheckLine, BottomCTA } from "@/components/website";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About 7th Sense",
      "7th Sense SEO offers link building, GEO prompt ranking, AEO audits and ChatGPT rank building for BlackHatWorld clients.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <PageIntro
        eyebrow="A SHARPER SENSE OF WHAT MATTERS"
        title="Your niche. Your next move."
        text="7th Sense SEO brings a focused range of link-building services to BlackHatWorld clients — with a direct conversation at the centre."
      />
      <section className="container about-grid">
        <div className="about-mark">
          7<span>th</span>
          <small>THE SENSE TO CHOOSE BETTER.</small>
        </div>
        <div>
          <div className="eyebrow">7TH SENSE SEO</div>
          <h2>
            Better links start
            <br />
            with better questions.
          </h2>
          <p>
            What are you building? Where do you want to compete? Which pages need support? Those
            questions shape a more purposeful link-building strategy.
          </p>
          <p>
            Our services cover niche edits, elite guest posts, home page article links, casino
            links, GEO prompt ranking, AEO audits and ChatGPT rank building.
          </p>
          <CheckLine>A service mix for different campaign needs</CheckLine>
          <CheckLine>Availability and scope confirmed before ordering</CheckLine>
          <CheckLine>Orders handled directly through BlackHatWorld</CheckLine>
        </div>
      </section>
      <BottomCTA />
    </>
  );
}
