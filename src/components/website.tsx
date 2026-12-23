import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import brandLogo from "@/assets/seventh-sense-logo.jpg.asset.json";
import {
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Link2,
  FileText,
  House,
  Spade,
  Search,
  ClipboardCheck,
  MessageSquare,
  Check,
  ShieldCheck,
} from "lucide-react";

export const bhw = "https://www.blackhatworld.com/members/7th-sense.818090/#about";
export const teams = "https://teams.live.com/l/invite/FEAUpqtm3Btaz7yHQI";
export const telegram = "https://t.me/bhw_7thsense";
export const services = [
  {
    slug: "niche-edits",
    name: "Niche Edits",
    label: "AUTHORITY, ALREADY ESTABLISHED",
    spec: "50+ DA/DR · 10K+ Traffic",
    description:
      "Get your link into existing, relevant articles. Established pages. Contextual placements. A stronger foundation for your next move.",
    icon: Link2,
    detail:
      "Build on the authority of content that is already live. Discuss your niche, target URLs and anchor preferences before selecting placements.",
  },
  {
    slug: "elite-guest-posts",
    name: "Elite Guest Posts",
    label: "YOUR CONTENT. BETTER COMPANY.",
    spec: "DR 30+ · 10K+ Traffic",
    description:
      "Fresh content on traffic-backed websites. Put your brand in the conversation with a contextual link built around your niche.",
    icon: FileText,
    detail:
      "A content-led approach to link building. Share your target pages and niche to discuss relevant publishing opportunities and content requirements.",
  },
  {
    slug: "home-page-links",
    name: "Home Page Article Links",
    label: "FRONT AND CENTRE",
    spec: "Sticky Posts",
    description:
      "Give your link a prominent home. Sticky article placements designed for brands that want more than a spot in the archives.",
    icon: House,
    detail:
      "Discuss home page article placements and sticky-post availability. Confirm the placement duration, site fit and terms before ordering.",
  },
  {
    slug: "casino-links",
    name: "Casino Links",
    label: "PLAY IN THE BIG LEAGUES",
    spec: "Billionaire Casino",
    description:
      "Specialist link-building opportunities for the casino space. A focused approach for a seriously competitive niche.",
    icon: Spade,
    detail:
      "Explore the Billionaire Casino offering for casino-focused campaigns. Ask for current site availability, placement specifications and pricing.",
  },
  {
    slug: "geo-prompt-ranking",
    name: "GEO Prompt Ranking Services",
    label: "BE VISIBLE IN GENERATIVE SEARCH",
    spec: "Prompt-focused GEO",
    description:
      "Build a clearer path to visibility in generative search with prompt-focused research, content signals and citation opportunities.",
    icon: Search,
    detail:
      "Discuss the prompts, topics and markets that matter to your brand. Shape a GEO campaign around your current visibility, relevant sources and realistic reporting. Generative-search mentions and rankings are not guaranteed.",
  },
  {
    slug: "aeo-audit",
    name: "AEO Audit",
    label: "FIND THE ANSWER-ENGINE GAPS",
    spec: "Answer engine audit",
    description:
      "Review how your brand and content are positioned for answer engines, with a focused audit of structure, clarity and citation readiness.",
    icon: ClipboardCheck,
    detail:
      "Start with your website, priority topics and target audience. Discuss an audit covering answer-focused content structure, entity clarity, internal linking and technical signals, then agree the findings and next steps. No ranking outcome is guaranteed.",
  },
  {
    slug: "chatgpt-rank-building",
    name: "ChatGPT Rank Building Services",
    label: "BUILD YOUR CHATGPT PRESENCE",
    spec: "ChatGPT-focused visibility",
    description:
      "Work on the sources, content and brand signals that can support stronger visibility when people use ChatGPT to explore your market.",
    icon: MessageSquare,
    detail:
      "Discuss your priority topics, competitors and current presence. Explore a campaign built around useful content, relevant third-party sources and brand clarity. ChatGPT answers vary, and inclusion, citations or rankings cannot be guaranteed.",
  },
];
export function pageHead(title: string, description: string) {
  const paths: Record<string, string> = {
    "Link Building With a Competitive Edge": "/",
    "Packages & Pricing": "/pricing",
    "Case Studies": "/case-studies",
    "Weekly Deals": "/weekly-deals",
    "About 7th Sense": "/about",
    Contact: "/contact",
  };
  const service = services.find((s) => s.name === title);
  const path = service ? `/services/${service.slug}` : (paths[title] ?? "/");
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "/#organization",
        name: "7th Sense SEO",
        description: "Link-building services for BlackHatWorld clients.",
        sameAs: [bhw],
      },
      { "@type": "WebPage", name: title, description, publisher: { "@id": "/#organization" } },
      ...(service
        ? [
            {
              "@type": "Service",
              name: service.name,
              description: service.description,
              serviceType: "Link building",
              provider: { "@id": "/#organization" },
            },
          ]
        : []),
    ],
  };
  return {
    links: [{ rel: "canonical", href: path }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      },
    ],
    meta: [
      { title: `${title} | 7th Sense SEO` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | 7th Sense SEO` },
      { property: "og:description", content: description },
      { property: "og:url", content: path },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
export function OrderButton({
  children = "Order Now",
  outline = false,
}: {
  children?: React.ReactNode;
  outline?: boolean;
}) {
  return (
    <a
      href={bhw}
      target="_blank"
      rel="noopener noreferrer"
      className={`button ${outline ? "button-outline" : "button-gold"}`}
    >
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
export function ContactButtons() {
  return (
    <div className="contact-buttons">
      <a href={telegram} target="_blank" rel="noopener noreferrer" className="button button-gold">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24ZM17.894 8.221c-.18 1.897-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.064-1.225-.46-1.9-.902-1.056-.692-1.653-1.123-2.678-1.798-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212-.07-.062-.174-.041-.249-.024-.106.024-1.793 1.139-5.061 3.345-.479.329-.913.489-1.303.48-.428-.009-1.252-.242-1.865-.441-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.53 6.998-3.018 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.12.098.153.23.169.322.016.092.036.302.02.478Z" />
        </svg>
        Telegram <ArrowUpRight size={17} />
      </a>
      <a href={teams} target="_blank" rel="noopener noreferrer" className="button button-gold">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="14" cy="5" r="3" />
          <circle cx="21" cy="7" r="2" />
          <path d="M18 11h5v5a3 3 0 0 1-5 2.24V11ZM10 10h9v8a5 5 0 0 1-9 3V10Z" opacity=".75" />
          <rect x="1" y="8" width="12" height="12" rx="1.5" />
          <path d="M4 11h6v1.5H7.75V17h-1.5v-4.5H4Z" fill="var(--primary)" />
        </svg>
        Teams <ArrowUpRight size={17} />
      </a>
    </div>
  );
}
export function Brand({ footer = false }: { footer?: boolean }) {
  const logoRef = useRef<HTMLImageElement>(null);
  const [logoFailed, setLogoFailed] = useState(false);

  // The image can fail before React attaches onError, so check once on mount too.
  useEffect(() => {
    const logo = logoRef.current;
    if (logo?.complete && logo.naturalWidth === 0) setLogoFailed(true);
  }, []);

  return (
    <Link to="/" className="brand" aria-label="7th Sense SEO home">
      {logoFailed ? (
        <span className="brand-name">7th Sense SEO</span>
      ) : (
        <img
          ref={logoRef}
          className="brand-logo"
          src={brandLogo.url}
          alt="7th Sense SEO Services"
          width={800}
          height={267}
          loading={footer ? "lazy" : "eager"}
          fetchPriority={footer ? "auto" : "high"}
          onError={() => setLogoFailed(true)}
        />
      )}
    </Link>
  );
}
export function Header() {
  const [mobile, setMobile] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button
          className="mobile-toggle"
          aria-label={mobile ? "Close menu" : "Open menu"}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav
          aria-label="Main navigation"
          className={mobile ? "main-nav is-open" : "main-nav"}
          onClick={() => setMobile(false)}
        >
          <Link to="/" activeProps={{ className: "active" }}>
            Home
          </Link>
          <div className="services-menu">
            <button
              className="services-toggle"
              onClick={(event) => {
                event.stopPropagation();
                event.currentTarget.parentElement?.classList.toggle("expanded");
              }}
              aria-label="Show services"
            >
              Services <ChevronDown size={13} />
            </button>
            <div className="services-dropdown">
              {services.map((s) => (
                <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }}>
                  {s.name}
                  <small>{s.spec}</small>
                </Link>
              ))}
            </div>
          </div>
          <Link to="/pricing">Packages & Pricing</Link>
          <Link to="/case-studies">Case Studies</Link>
          <Link to="/weekly-deals" className="deals-nav">
            Weekly Deals <span>%</span>
          </Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <ContactButtons />
        </nav>
        {ready && (
          <span className="sr-only" data-testid="website-ready">
            Website ready
          </span>
        )}
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Brand footer />
          <p>
            Better links. A sharper strategy.
            <br />
            Your next competitive edge.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/pricing">Packages & Pricing</Link>
          <Link to="/case-studies">Case Studies</Link>
          <Link to="/weekly-deals">Weekly Deals</Link>
        </div>
        <div>
          <h3>Let’s talk links</h3>
          <Link to="/contact">Contact 7th Sense</Link>
          <a href={bhw} target="_blank" rel="noopener noreferrer">
            Find us on BlackHatWorld <ArrowUpRight size={14} />
          </a>
          <Link to="/about">About us</Link>
        </div>
        <div className="footer-action">
          <span>READY FOR YOUR NEXT MOVE?</span>
          <ContactButtons />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} 7th Sense SEO. All rights reserved.</span>
        <span>
          7thsenseseo.com <span className="gold-dot">•</span> Built for ambitious brands.
        </span>
      </div>
    </footer>
  );
}
export function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <Link key={s.slug} to="/services/$slug" params={{ slug: s.slug }} className="service-card">
          <div className="card-top">
            <span className="service-icon">
              <s.icon size={23} />
            </span>
            <span className="card-number">0{i + 1}</span>
          </div>
          <h3>{s.name}</h3>
          <p>{s.description}</p>
          <div className="card-bottom">
            <span>{s.spec}</span>
            <ArrowUpRight size={20} />
          </div>
        </Link>
      ))}
    </div>
  );
}
export function GrowthGraphic() {
  return (
    <div className="growth-visual" aria-label="Illustrative search visibility dashboard">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="visual-spark s-one">+</div>
      <div className="visual-spark s-two">+</div>
      <div className="authority-pill">
        <ShieldCheck size={18} />
        <span>Authority. Relevance. Impact.</span>
      </div>
      <div className="growth-panel">
        <div className="panel-head">
          <span>
            <span className="gold-dot">●</span> SEARCH VISIBILITY
          </span>
          <span className="panel-dots">•••</span>
        </div>
        <div className="panel-value">
          A higher standard.
          <span>
            <ArrowUpRight size={16} /> Built to move forward
          </span>
        </div>
        <div className="chart-area">
          <svg
            viewBox="0 0 420 175"
            role="img"
            aria-label="Illustrative upward trend, not actual client results"
          >
            <defs>
              <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity=".24" />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0 150H420M0 105H420M0 60H420M0 15H420"
              stroke="var(--visual-line)"
              strokeDasharray="3 5"
            />
            <path
              d="M0 151L30 140L65 146L95 116L125 122L153 96L180 105L211 76L238 85L270 55L301 64L330 31L359 40L390 13L415 6V175H0Z"
              fill="url(#chart-fill)"
            />
            <path
              d="M0 151L30 140L65 146L95 116L125 122L153 96L180 105L211 76L238 85L270 55L301 64L330 31L359 40L390 13L415 6"
              fill="none"
              stroke="var(--primary)"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="415" cy="6" r="5" fill="var(--primary)" />
          </svg>
          <div className="chart-months">
            <span>BUILD</span>
            <span>STRENGTHEN</span>
            <span>GROW</span>
          </div>
        </div>
        <div className="panel-foot">
          <span>
            <i /> A smarter link-building mix
          </span>
          <span>Illustrative view</span>
        </div>
      </div>
      <div className="ranking-pill">
        <span className="ranking-icon">
          <ArrowUpRight size={24} />
        </span>
        <div>
          <strong>Your next competitive edge</strong>
          <small>Quality links. Clear purpose.</small>
        </div>
      </div>
    </div>
  );
}
export function PageIntro({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <div className="eyebrow">
          <span />
          {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
export function BottomCTA() {
  return (
    <section className="bottom-cta">
      <div className="container">
        <div>
          <span className="eyebrow">MAKE YOUR NEXT MOVE</span>
          <h2>Good links don’t happen by accident.</h2>
          <p>Tell us what you’re building. Let’s find the right placements.</p>
        </div>
        <OrderButton>Let’s talk strategy</OrderButton>
      </div>
    </section>
  );
}
export function CheckLine({ children }: { children: React.ReactNode }) {
  return (
    <div className="check-line">
      <Check size={17} />
      {children}
    </div>
  );
}
export { ArrowRight, ArrowUpRight };
