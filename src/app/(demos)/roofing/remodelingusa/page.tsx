import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Barlow_Condensed } from "next/font/google";
import { Faq } from "@/components/trade/Faq";
import { HowItWorks } from "@/components/trade/HowItWorks";
import { Proof } from "@/components/trade/Proof";
import { RequestForm } from "@/components/trade/RequestForm";
import { Section } from "@/components/trade/Section";
import { ServiceArea } from "@/components/trade/ServiceArea";
import { Services } from "@/components/trade/Services";
import { CtaBand, SiteFooter } from "@/components/trade/SiteFooter";
import { SiteHeader } from "@/components/trade/SiteHeader";
import { Stars } from "@/components/trade/Stars";
import { remodelingUsa as site } from "@/data/trade/remodelingusa";
import "./rusa.css";

// his site's heading face, so the concept reads as his brand
const barlow = Barlow_Condensed({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-barlow", display: "swap" });

export const metadata: Metadata = {
  title: "Remodeling USA homepage concept | Schrader Web Solutions",
  description: "Concept mockup of a two-path homepage for Remodeling USA Roofing & Construction. Not the live site.",
  robots: { index: false, follow: false },
  icons: { icon: "/roofing/remodelingusa/img/logo.webp" },
};

/** Two-path hero: storm damage and planned projects get equal weight, booking form beside them. */
function TwoPathHero() {
  return (
    <div className="wrap hero-grid">
      <div className="hero-intro">
        <h1 id="hero-title">{site.hero.title}</h1>
        <p className="lead muted">{site.hero.lead}</p>
        <div className="paths">
          <a className="path" href="#request">
            <h2>Storm or hail damage?</h2>
            <p className="small">Free inspection with photos for your claim. Coverage is decided by your insurance carrier.</p>
            <span className="btn btn-primary">Book a free inspection</span>
          </a>
          <a className="path" href="#request">
            <h2>Planning a roof, siding or remodel?</h2>
            <p className="small">Roofs, siding, gutters, windows, kitchens, baths and basements.</p>
            <span className="btn btn-blue">Get a free estimate</span>
          </a>
        </div>
      </div>
      <RequestForm site={site} />
      <div className="hero-extra">
        <div className="hero-call">
          <a className="btn btn-ghost" href={`tel:${site.phone.tel}`} aria-label={`Call or text ${site.phone.display}, ${site.name}`}>Call or text {site.phone.display}</a>
          <span className="note-line small">{site.hero.note}</span>
        </div>
        <p className="rating small">
          <Stars />
          <a href={site.rating.url}>{site.rating.score} out of 5 on Google · {site.rating.count} reviews</a>
        </p>
      </div>
    </div>
  );
}

export default function Page() {
  const theme = { "--red": site.theme?.accent, "--red-dark": site.theme?.accentDark, "--navy": site.theme?.navy } as CSSProperties;
  return (
    <div className={`trade rusa ${barlow.variable}`} style={theme}>
      <a className="skip" href="#main">Skip to main content</a>
      <div className="note"><div className="wrap">Concept mockup prepared by Schrader Web Solutions. Not the live site.</div></div>
      <SiteHeader site={site} />
      <main id="main">
        <Section className="hero" tone="navy" waveTo="white" labelledBy="hero-title"><TwoPathHero /></Section>
        <Section id="services" waveTo="tint" labelledBy="services-title"><Services site={site} /></Section>
        <Section id="how" tone="tint" waveTo="white" flip labelledBy="how-title"><HowItWorks site={site} /></Section>
        <Section id="reviews" waveTo="tint" labelledBy="reviews-title"><Proof site={site} /></Section>
        <Section id="area" tone="tint" waveTo="navy" labelledBy="area-title">
          <ServiceArea site={site} />
          <Faq site={site} />
        </Section>
      </main>
      <div className="dark">
        <CtaBand site={site} />
        <SiteFooter site={site} />
      </div>
    </div>
  );
}
