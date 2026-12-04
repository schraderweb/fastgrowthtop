import { HoursList } from "@/components/trade/Faq";
import type { TradeSite } from "@/components/trade/types";

// Concept mockup. Business details from remodelingusa.net (homepage, footer, claim page), 20 Nov 2026.
// Anything not verified (Google rating, review dates, hours, warranty, certifications, financing) is a .ph placeholder.
const img = (f: string) => `/roofing/remodelingusa/img/${f}`;
const phone = { display: "847-596-0799", tel: "+18475960799" };
const ph = (t: string) => <span className="ph">{t}</span>;

const hours = [
  "Office: [one agreed set of hours, same on every listing]",
  "Calls and texts answered evenings and weekends",
];

const icon = (d: string) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

export const remodelingUsa: TradeSite = {
  name: "Remodeling USA Roofing & Construction Inc.",
  logo: { src: img("logo.webp"), width: 298, height: 90, alt: "Remodeling USA Roofing and Construction" },
  phone,
  address: ["2110 Robinwood Ln", "Riverwoods, IL 60015"],
  theme: { accent: "#BE222A", accentDark: "#9C1B22", navy: "#081733" },
  rating: {
    score: ph("4.x"),
    count: ph("live count"),
    url: "https://www.google.com/search?q=Remodeling+USA+Roofing+%26+Construction+Riverwoods+IL",
  },
  nav: [
    { label: "Storm damage", href: "#storm" },
    { label: "Remodeling", href: "#remodeling" },
    { label: "Reviews", href: "#reviews" },
    { label: "Service area", href: "#area" },
    { label: "FAQ", href: "#faq" },
  ],
  hero: {
    title: <>Roofing, siding and remodeling for the North&nbsp;Shore</>,
    lead: "Family-owned in Riverwoods. Storm damage or a planned project, one local crew from inspection to cleanup.",
    note: "Calls and texts answered evenings and weekends.",
  },
  form: {
    title: "Book a free inspection",
    sub: "Pick what you need. We’ll confirm a real open time from our calendar.",
    services: ["Storm or hail damage", "Roof replacement or repair", "Siding", "Gutters", "Windows", "Kitchen remodel", "Bathroom remodel", "Basement remodel", "Other"],
  },
  how: {
    title: "From first call to final cleanup",
    lead: "One family-run team, start to finish. Here’s what happens after you reach out.",
    steps: [
      { title: "Call, text or book online", body: "Pick a real open time, or text photos of the damage any time, day or night." },
      { title: "Free inspection and a clear scope", body: "Photos and observations from the inspection, with materials and labor explained before work starts." },
      { title: "Built by our own crew", body: "No subcontractor roulette: our crew handles the job from preparation through cleanup." },
    ],
    image: { src: img("crew-installing.webp"), width: 1242, height: 805, alt: "Remodeling USA crew installing a new roof" },
  },
  services: {
    title: "Storm repairs and planned projects, under one roof",
    groups: [
      {
        id: "storm", title: "Roofing and storm damage", tone: "warm",
        icon: icon("M3 11l9-7 9 7M5 10v10h14V10"),
        items: [
          { label: "Hail and wind damage inspection", note: "Photos and observations you can share with your insurance carrier." },
          { label: "Roof replacement" },
          { label: "Roof repair" },
          { label: "Roof inspections" },
        ],
      },
      {
        id: "exterior", title: "Siding, gutters and windows", tone: "cool",
        icon: icon("M4 4h16v16H4zM4 12h16M12 4v16"),
        items: [
          { label: "Siding installation and repair" },
          { label: "Gutters" },
          { label: "Windows" },
        ],
      },
      {
        id: "remodeling", title: "Remodeling", tone: "neutral",
        icon: icon("M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"),
        items: [
          { label: "Kitchens" },
          { label: "Bathrooms" },
          { label: "Basements" },
        ],
      },
    ],
    extras: [
      {
        id: "claims", title: "Help with the construction side of a claim",
        body: "We provide photos and observations from our inspection, define the restoration scope and explain materials and labor. Coverage and claim decisions are made by your insurance carrier and your policy: we’re a roofing and construction contractor, not an insurance company or public adjuster.",
      },
    ],
    closing: "Serving Riverwoods, Deerfield, Lincolnshire, Bannockburn, Northbrook, Highland Park and Lake Forest.",
  },
  proof: {
    title: "North Shore homeowners on Remodeling USA",
    creds: [
      "BBB accredited, A+ rating",
      "Family-owned in Riverwoods",
      "Licensed and insured",
      "[Warranty length, once confirmed]",
      "[Manufacturer certification, once confirmed]",
      "[Financing, once confirmed]",
    ],
    // quotes as shown on remodelingusa.net; dates to come from the live Google feed
    reviews: [
      { quote: "The absolute best choice I could have made was going with this company. Ken is a wonderful person and he followed through with exactly what he said he would do.", author: "Rizzi R.", date: "[date from Google]" },
      { quote: "My grandmother had some bad-luck with a storm and her roof was torn up. I was referred to Ken and he went ABOVE & BEYOND to take care of us.", author: "Mike V.", date: "[date from Google]" },
      { quote: "I’ve never hired a company that works so efficiently, and with such high quality.", author: "Karolina J.", date: "[date from Google]" },
    ],
    photos: [
      { src: img("project-home-newroof.webp"), width: 1242, height: 818, alt: "Two-story home with a new roof by Remodeling USA", caption: "New roof, North Shore home." },
      { src: img("project-stone-home.webp"), width: 1242, height: 813, alt: "Stone-front home after exterior work by Remodeling USA", caption: "Exterior work, stone-front home." },
      { src: img("project-truck-home.webp"), width: 1400, height: 787, alt: "Remodeling USA truck outside a home during a roofing job", caption: "Our crew on the job." },
    ],
  },
  area: {
    title: "Serving the North Shore",
    intro: "Based at 2110 Robinwood Ln in Riverwoods, close to every town we serve.",
    towns: ["Riverwoods", "Deerfield", "Lincolnshire", "Bannockburn", "Northbrook", "Highland Park", "Lake Forest"],
    map: {
      src: "https://www.google.com/maps?q=2110+Robinwood+Ln,+Riverwoods,+IL+60015&output=embed",
      title: "Map showing Remodeling USA in Riverwoods, IL",
    },
  },
  faqs: [
    {
      q: "Will you handle my insurance claim?",
      a: <p>We help with the construction side: inspection photos and observations, the restoration scope, materials and labor. Coverage, claim approval, payment, deductibles and depreciation are decided by your insurance carrier and your policy. We’re a roofing and construction contractor, not an insurance company or public adjuster, and we don’t guarantee any claim outcome.</p>,
    },
    { q: "Do you do remodeling as well as roofing?", a: <p>Yes. Kitchens, bathrooms and basements, plus roofing, siding, gutters and windows.</p> },
    {
      q: "Can I reach you after hours?",
      a: <><p>Yes. Call or text <a href={`tel:${phone.tel}`}>{phone.display}</a> evenings and weekends, and text photos of storm damage any time.</p><HoursList hours={hours} /></>,
    },
    { q: "Which towns do you serve?", a: <p>Riverwoods, Deerfield, Lincolnshire, Bannockburn, Northbrook, Highland Park and Lake Forest.</p> },
    { q: "What warranty do you offer?", a: <p>{ph("Warranty length and terms, once confirmed")}</p> },
    { q: "Do you offer financing?", a: <p>{ph("Financing details, once confirmed")}</p> },
  ],
  hours,
  dispatchNote: `Storm damage after hours? Call or text ${phone.display}.`,
  cta: {
    title: "Storm damage tonight? Call or text now.",
    body: `${phone.display} is answered evenings and weekends. Text photos of the damage and we’ll book your free inspection.`,
  },
  footer: {
    services: [
      { label: "Roofing and storm damage", href: "#storm" },
      { label: "Siding, gutters and windows", href: "#exterior" },
      { label: "Remodeling", href: "#remodeling" },
      { label: "Insurance claim help", href: "#claims" },
    ],
    company: [
      { label: "About", href: "https://remodelingusa.net/about-us" },
      { label: "Reviews", href: "#reviews" },
      { label: "Service area", href: "#area" },
      { label: "Facebook", href: "https://www.facebook.com/remodelingusa/" },
    ],
    bottom: "© 2026 Remodeling USA Roofing & Construction Inc. · Family-owned in Riverwoods, IL",
  },
};
