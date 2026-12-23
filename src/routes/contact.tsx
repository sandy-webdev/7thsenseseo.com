import { createFileRoute } from "@tanstack/react-router";
import { pageHead, PageIntro, OrderButton, CheckLine, ContactButtons } from "@/components/website";
import { MessageSquare } from "lucide-react";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact",
      "Contact 7th Sense SEO on Telegram or Teams to discuss your link-building campaign, availability and pricing. Orders are available through BlackHatWorld.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="LET’S TALK LINKS"
        title="A direct line to your next move."
        text="Have a niche in mind, a campaign to plan or a question about availability? Start a conversation on Telegram or Teams."
      />
      <section className="container contact-grid">
        <div className="contact-card">
          <MessageSquare size={33} />
          <h2>Let’s talk about your campaign.</h2>
          <p>
            Get in touch on Telegram or Teams to discuss services, confirm pricing and plan your next move.
          </p>
          <ContactButtons />
          <p className="contact-order-note">Prefer BlackHatWorld? You can still place your order there.</p>
          <OrderButton>Open BlackHatWorld profile</OrderButton>
        </div>
        <div className="contact-guide">
          <div className="eyebrow">MAKE THE FIRST MESSAGE COUNT</div>
          <h2>Tell us a little about your campaign.</h2>
          <CheckLine>Your niche and website</CheckLine>
          <CheckLine>The URLs you want to support</CheckLine>
          <CheckLine>Your preferred services and quantities</CheckLine>
          <CheckLine>Your budget and timing</CheckLine>
          <p>
            Choose Telegram or Teams to get in touch, or BlackHatWorld for orders. No enquiry form or on-site
            payment is required.
          </p>
        </div>
      </section>
    </>
  );
}
