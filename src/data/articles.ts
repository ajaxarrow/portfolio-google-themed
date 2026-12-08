import {getGalleryImages} from "./gallery.ts";

export type ArticleAccent = "googleblue" | "googlered" | "googlegreen" | "googleyellow";

export interface ArticleEntry {
  /** Ties each article to one of the site's existing brand colors, giving it its own
   *  character (kicker, rule, accents) while staying inside the established palette. */
  accent: ArticleAccent;
  bodyHtml: string;
  /** Shows this YouTube video as the hero instead of the first photo. */
  youtubeId?: string;
  /** schema.org type for the page's JSON-LD. TechArticle unless set. */
  schema?: "Article" | "TechArticle";
  /** ISO date (YYYY, YYYY-MM or YYYY-MM-DD). */
  datePublished?: string;
  keywords?: string[];
  /** <title> / meta description. Fall back to "<entry title> | Jiu Axl Tabilla" and the entry description. */
  seoTitle?: string;
  seoDescription?: string;
  /** Alt text per photo, same order as the gallery (hero first). */
  alts?: string[];
  /** The product this page is about. Adds a "Visit" link and SoftwareApplication JSON-LD. */
  app?: {
    name: string;
    url: string;
    category: string;
    os: string;
    /** Built for Buzzerboy Inc: the organization is the creator and I am a contributor. */
    org?: boolean;
  };
}

const AUTOMATION_ID = "document-expiration-monitoring";
const shots = getGalleryImages(AUTOMATION_ID);
const fig = (index: number, alt: string, caption: string) =>
  `<figure><img src="${shots[index]}" alt="${alt}" loading="lazy" decoding="async" role="button" tabindex="0" aria-label="Enlarge: ${alt}"/><figcaption>${caption}</figcaption></figure>`;

export const articles: Record<string, ArticleEntry> = {
  "resource-speaker-cisc-training": {
    accent: "googleblue",
    schema: "Article",
    datePublished: "2026-01-21",
    keywords: ["resource speaker", "Central Mindanao University", "Vue.js", "Laravel API integration", "client-side frameworks"],
    seoTitle: "Resource Speaker at CMU CISC: Vue.js and Laravel API Seminar | Jiu Axl Tabilla",
    seoDescription: "Jiu Axl Tabilla returned to Central Mindanao University as resource speaker for the CISC OJT Pre-Deployment Seminar, on Vue.js and Laravel APIs.",
    bodyHtml: `
      <p>In January 2026, I returned to the College of Information and Computing Sciences (CISC) at Central Mindanao University as a resource speaker for the On-the-Job Training Pre-Deployment Seminar, a two-day orientation for students about to start their industry practicum.</p>
      <p>As a software development graduate, I remember that in our time the most in-demand skill was client-side frameworks, driven by the rise of single-page applications (SPAs). I shared what I know about client-side frameworks and API integration, along with practical advice on being a good developer and teammate, handling clients, and meeting deadlines.</p>
      <p>I covered the core concepts, then demonstrated the basics of an SPA with Vue.js and showed API implementation and integration with Laravel. I chose this stack because many companies where my classmates did their training used Laravel and Vue.js.</p>
    `,
  },
  "resource-person": {
    accent: "googlegreen",
    schema: "Article",
    datePublished: "2025-08-13",
    keywords: ["resource person", "NOMCAARRD", "knowledge management", "IEC materials", "Central Mindanao University capstone"],
    seoTitle: "Resource Person: Knowledge Management and IEC Training | Jiu Axl Tabilla",
    seoDescription: "Jiu Axl Tabilla and his Central Mindanao University capstone team presented their knowledge management system at a NOMCAARRD training in Malaybalay City.",
    bodyHtml: `
      <p>In August 2025, I served as a resource person for a training on the Basics of Knowledge Management and IEC (Information, Education, and Communication) Materials Development and Production. It was organized by NOMCAARRD (the Northern Mindanao Consortium for Agriculture, Aquatic, and Resources Research and Development) at the Northern Mindanao Agricultural Crops and Livestock Research Complex in Dalwangan, Malaybalay City.</p>
      <p>I was joined by my co-proponents from our college capstone project: a knowledge management system (KMS) with integrated mapping, built for NOMCAARRD as our client. After we defended the capstone, they invited us to present the system to other affiliates of the organization.</p>
      <p>We gave a basic demonstration of the whole process and flow, what the system can do, and how other organizations can contribute to and access its content. We also explained that contributors control who sees their content and can choose to share it with other affiliates.</p>
      <p>Although our part in the two-day program was small, we also learned from the other resource persons. It was a good experience to share our work and learn from others in return.</p>
    `,
  },
  "document-expiration-monitoring": {
    accent: "googlegreen",
    youtubeId: "KvI645guDzE",
    datePublished: "2026-12",
    keywords: ["n8n automation", "document expiration monitoring", "expiry reminders", "Google Drive", "Google Sheets", "Gmail", "recursive Google Drive scanning in n8n", "n8n recursive folder scan", "n8n sub-workflow"],
    seoTitle: "Document Expiration Monitoring with n8n: Automated Expiry Reminders",
    seoDescription: "n8n workflows that recursively scan Google Drive folders, log expiry dates in Google Sheets and send Gmail alerts before permits and licences expire.",
    bodyHtml: `
      <p>Permits, licences and certificates tend to live in Drive folders, and their expiry dates get noticed too late. This automation watches a folder and warns before anything lapses.</p>
      <p>It is built as four n8n workflows: one main Ingest workflow and three sub-workflows it calls.</p>
      <h2>Ensure Sheet</h2>
      <p>Give it a spreadsheet ID. If the Applicable and Not Applicable tabs or the header row are missing, it creates them, so there is no manual sheet setup.</p>
      ${fig(0, "The Ensure Sheet workflow in n8n", "Ensure Sheet creates the tabs and header row when they are missing.")}
      <h2>List Files</h2>
      <p>This lists the children of a folder. When one of them is a subfolder, the workflow calls itself, so every nested file is found along with its folder path.</p>
      ${fig(1, "The recursive List Files workflow in n8n", "List Files calls itself for each subfolder.")}
      <h2>Daily Check</h2>
      <p>Daily Check reads the sheet and works out how many days each document has left. It then decides whether an email is due: reminders at 30, 15 and 7 days, and an escalation once the document has expired. It records what was sent, so nobody gets the same email twice.</p>
      ${fig(2, "The Daily Check workflow in n8n", "Daily Check decides which reminder, if any, is due.")}
      <h2>Ingest, the main workflow</h2>
      <p>Ingest runs every 10 minutes. It calls Ensure Sheet and List Files, skips files that are already logged, and classifies the rest. PDF and DOCX files are applicable. Everything else goes to the Not Applicable tab.</p>
      ${fig(3, "The full Ingest workflow in n8n", "The full Ingest workflow, from the schedule trigger to the sheet.")}
      ${fig(4, "The classification step of the Ingest workflow", "Files are split into applicable and not applicable.")}
      <p>Applicable files are downloaded and their text is extracted. Rules look for the expiry date first. When the rules find none, an AI second look reads the text. Ambiguous dates, such as an unclear day and month order, are flagged for review. The results are saved to the sheet, and then Ingest runs Daily Check.</p>
      ${fig(5, "The date extraction step of the Ingest workflow", "Dates are found by rules first, with an AI second look as a fallback.")}
      <h2>The result</h2>
      <p>Reminder and escalation emails go out through Gmail.</p>
      ${fig(6, "Reminder and escalation emails in Gmail", "Reminder and escalation emails in Gmail.")}
      <p>The sheet holds each document's expiry date, days left, status, date source and the evidence text the date was read from.</p>
      ${fig(7, "The Google Sheet listing each document with its expiry date and status", "The sheet shows the expiry date, days left, status, date source and evidence.")}
    `,
  },
  "straightline": {
    accent: "googleblue",
    datePublished: "2026-02",
    keywords: ["customer acquisition platform", "CRM lead capture", "website form to CRM", "lead qualification automation", "Twilio SMS campaigns", "Twilio SMS campaigns from a Django CRM", "Twilio calling CRM developer", "Django CRM Twilio integration"],
    seoTitle: "StraightLine: Customer Acquisition Platform and CRM | Jiu Axl Tabilla",
    seoDescription: "How I led the initial development of StraightLine at Buzzerboy Inc.: a Django CRM with website lead capture, lead automations, Twilio SMS campaigns and calling.",
    app: {name: "StraightLine", url: "https://www.usestraightline.com/welcome/", category: "BusinessApplication", os: "Web", org: true},
    alts: [
      "StraightLine website landing page for SaaS companies growing through AWS Marketplace",
      "StraightLine website case study page about a SaaS company's AWS Marketplace launch",
      "StraightLine CRM dashboard with leads by source, qualification rate and active automations",
    ],
    bodyHtml: `
      <p>StraightLine is a customer acquisition platform built at Buzzerboy Inc. I led the initial development. It started as a CRM, and it has grown into a full customer acquisition stack since then, with other developers on the team adding features on top of the first version.</p>
      <h2>It started as a CRM for lead capture</h2>
      <p>The first job was simple: gather leads in one place. A lead is someone who filled in a form or was entered by hand. Each one arrives with a status, their contact details and where they came from, so nobody has to dig through inboxes to find out who asked about what.</p>
      <h2>From a website form to the CRM</h2>
      <p>A website connects directly to StraightLine. You attach a form on your site to a lead source, and when someone fills it in, a lead appears in the CRM. Nobody copies anything over. Because every lead keeps its source, you can also see which pages and campaigns actually bring people in.</p>
      <h2>Lead qualification automation</h2>
      <p>A new lead can start an automation. An automation is a list of steps that run in order, like sending an email, waiting, or updating a field. The flows I care about most are verifying a new lead, qualifying them and sending the right email at the right time. A lead can also get a short questionnaire, and when they answer it correctly they are marked as qualified and can be moved into contacts. Every run is logged, so when something looks off you can see what fired and what failed.</p>
      <h2>Twilio SMS campaigns and calling leads</h2>
      <p>The Twilio work in StraightLine is mine. A team connects its own Twilio account in the settings, and from then on SMS and WhatsApp conversations are threaded on each contact's page. Replies come back into the same thread. SMS campaigns go out to a group of contacts, and a team member can call a lead from the browser without leaving the contact record. If you are looking for a Twilio calling CRM developer, this is the work I would point you to.</p>
      <h2>What I did and what I did not</h2>
      <p>I led the initial development: the backend architecture, the data models and the first working version of the CRM. It is a Django application. Other developers built features that came later, and I will not claim those. I am proud of the early decisions though, because the product kept growing on top of them without a rewrite.</p>
    `,
  },
  "techrepnetwork": {
    accent: "googleblue",
    datePublished: "2026-04",
    keywords: ["marketplace for tech sales", "network of remote tech sales reps", "commission-based sales reps marketplace", "independent sales rep platform", "Laravel marketplace developer"],
    seoTitle: "TechRepNetwork: Marketplace for Remote Tech Sales Reps | Jiu Axl Tabilla",
    seoDescription: "I led the initial development of TechRepNetwork at Buzzerboy Inc.: a Laravel and React marketplace for tech companies and commission-based sales reps.",
    app: {name: "TechRepNetwork", url: "https://www.techrepnetwork.com/", category: "BusinessApplication", os: "Web", org: true},
    alts: [
      "TechRepNetwork homepage: the network where sales talent meets high-growth tech companies",
      "TechRepNetwork homepage section for sales reps looking for work and companies hiring commission-based reps",
      "TechRepNetwork pricing section with Starter, Growth and Partner plans",
    ],
    bodyHtml: `
      <p>TechRepNetwork is a marketplace for tech sales. It connects technology companies with independent, remote sales reps who work on commission. I led its initial development at Buzzerboy Inc., and another team maintains it now. It is built with Laravel on the backend and React on the frontend.</p>
      <h2>The problem it solves</h2>
      <p>A young tech company often needs sales reach before it can afford a full sales team. An independent rep, on the other side, needs products worth selling and a way to get paid fairly for what they close. This network of remote tech sales reps puts the two in the same place, and commission is the thing that keeps their interests lined up.</p>
      <h2>How the marketplace works</h2>
      <p>Companies create a profile and list what they sell. Reps create a profile, browse companies and open roles, and apply. When both sides agree there is a contract between them. When a rep brings in a deal, they register it, the company reviews it, and the money that follows is tracked as transactions. Companies and reps can also leave reviews for each other afterwards.</p>
      <p>It is a commission-based sales reps marketplace, so most of the care went into the deal workflow. A deal has to be clear to both sides at every step, because that is where trust is won or lost on a platform like this.</p>
      <h2>An independent sales rep platform that stays safe</h2>
      <p>Accounts sign in with two-factor codes, and companies manage their own team and roles. Reps get payment preferences so they are paid the way they want. These are not exciting features, but a marketplace that handles other people's money and deals needs them from day one.</p>
      <h2>Laravel and React</h2>
      <p>Laravel suits a marketplace like this, because accounts, roles and a solid ORM are there from the start. The frontend is React, wired to Laravel through Inertia. If you need a Laravel marketplace developer, this is the project that shows how I work.</p>
      <h2>SEO for the site</h2>
      <p>I also looked after the SEO of the public site: page titles and descriptions, structured data and the sitemap. It is a secondary skill for me, not my main job, but it matters for a marketplace that has to be found by both reps and companies.</p>
    `,
  },
  "visage": {
    accent: "googlered",
    datePublished: "2026-09",
    keywords: ["UGC creator marketplace", "UGC for tech startups", "creator marketplace app", "Flutter marketplace app developer"],
    seoTitle: "Visage: UGC Creator Marketplace for Tech Startups | Jiu Axl Tabilla",
    seoDescription: "I led the initial web and mobile development of Visage at Buzzerboy Inc.: a UGC creator marketplace with a Laravel and React web app and a Flutter mobile app.",
    app: {name: "Visage", url: "https://joinvisage.com/", category: "BusinessApplication", os: "Web, Android, iOS", org: true},
    alts: [
      "Visage landing page with the headline 'Your script, in a real creator's voice' and a launch waitlist",
      "Visage how-it-works step showing a completed gig, approved content and a direct creator payout",
      "Visage creator sign-up form for early access",
      "Visage FAQ section answering common creator and brand questions",
      "Visage referral banner and site footer",
    ],
    bodyHtml: `
      <p>Visage is a UGC creator marketplace. It connects everyday people who are comfortable on camera with tech companies and startups that need short-form video. I led the initial web and mobile development at Buzzerboy Inc. The web app is Laravel with React, and the mobile app is built with Flutter.</p>
      <h2>Why a UGC marketplace for tech startups</h2>
      <p>Startups want authentic video: product demos, testimonials, ads that look like a real person made them. Creators want paid work without an agency taking a cut in the middle. Visage lets a creator set their own rate and lets a brand post a brief and find someone who fits, so the two deal with each other directly.</p>
      <h2>From brief to payment</h2>
      <p>A brand posts a gig. Creators apply, and a booking is made once both sides agree. The creator delivers the video and the brand approves it. When every deliverable is approved, an invoice is created automatically, the platform tracks the payment, and the creator confirms they received it. Only then do reviews unlock. I like that last rule because it keeps the reviews honest.</p>
      <p>Around that flow sit the pieces a creator marketplace app needs: profiles for creators and companies, a directory to discover each other, a gig board, notifications, favorites and platform settings for the team that runs it.</p>
      <h2>One backend, two apps</h2>
      <p>The web app and the Flutter app both talk to the same Laravel backend. That kept the rules for bookings, deliverables and payments in one place. If you are looking for a Flutter marketplace app developer who can also build the backend it talks to, this is the project to read.</p>
      <h2>Where it stands</h2>
      <p>The public site is collecting a waitlist for creators and brands ahead of launch. I led the first version of both apps, and I am not the only person who has worked on it since.</p>
    `,
  },
  "goironfort": {
    accent: "googleblue",
    datePublished: "2024-07",
    keywords: ["IronFort compliance platform", "continuous compliance"],
    seoTitle: "IronFort: Continuous Compliance Platform | Jiu Axl Tabilla",
    seoDescription: "I am part of the Buzzerboy Inc. team behind IronFort, a continuous compliance platform. My role: product designer, then full-stack developer, plus QA.",
    app: {name: "IronFort", url: "https://www.goironfort.com/", category: "BusinessApplication", os: "Web", org: true},
    alts: [
      "IronFort website hero with a form to book a compliance strategy call",
      "IronFort website page about compliance for Canadian government programs",
      "IronFort compliance resource library with free guides and checklists",
    ],
    bodyHtml: `
      <p>IronFort is a continuous compliance platform for Canadian government, healthcare and SaaS teams. The idea is to keep compliance up to date all year instead of rebuilding it by hand for every audit.</p>
      <p>I am part of the Buzzerboy Inc. team behind IronFort. I joined as a product designer in the second half of 2024, moved into full-stack development in 2025, and I have done QA along the way.</p>
      <p>I can't go into how the product works inside, so this page sticks to what the public site already shows. You can see the platform, its resources and how to book a call at goironfort.com.</p>
    `,
  },
  "socbridge": {
    accent: "googlegreen",
    datePublished: "2026-04",
    keywords: ["SOC 2 compliance", "SocBridge"],
    seoTitle: "SocBridge: SOC 2 Compliance Service Website | Jiu Axl Tabilla",
    seoDescription: "I worked on the SocBridge website at Buzzerboy Inc. as frontend developer, with some SEO management. SocBridge is a done-for-you SOC 2 compliance service.",
    app: {name: "SocBridge", url: "https://socbridge.com/", category: "BusinessApplication", os: "Web", org: true},
    alts: [
      "SocBridge website homepage: your SOC 2, completely done for you",
      "SocBridge website with a customer testimonial and pricing plans",
      "SocBridge trust directory page for a company listing",
      "SocBridge free cloud environment scan page",
    ],
    bodyHtml: `
      <p>SocBridge is a done-for-you SOC 2 compliance service. The public site explains the service, shows pricing, offers a free scan of a cloud environment and has a directory of company trust pages.</p>
      <p>At Buzzerboy Inc. I worked as a frontend developer on the SocBridge website, and I also handled some of its SEO management. Like IronFort, it is a client product, so I am keeping this page to the public side of it and my role.</p>
      <p>You can see the result at socbridge.com.</p>
    `,
  },
  "saferoute": {
    accent: "googlegreen",
    datePublished: "2026-11",
    keywords: ["weather-aware truck routing", "truck route planner by weight and weather", "React Django app"],
    seoTitle: "SafeRoute: Weather-Aware Truck Route Planner | Jiu Axl Tabilla",
    seoDescription: "SafeRoute is a solo project that ranks truck routes by the weather the truck will meet and the weight of its load. React frontend, Django REST backend.",
    app: {name: "SafeRoute", url: "https://saferoutemap.netlify.app/", category: "BusinessApplication", os: "Web"},
    alts: [
      "SafeRoute map comparing truck routes from Grand Island to Rapid City with the recommended route highlighted",
      "SafeRoute weather time slider moving along the recommended truck route",
      "SafeRoute scoring explanation listing wind, rain and snow risk levels",
      "SafeRoute trip planner with start, destination and load weight inputs",
    ],
    bodyHtml: `
      <p>SafeRoute is a weather-aware truck routing tool I built on my own. You enter where a truck starts, where it is going and how heavy the load is, and it shows you which route is safest to take.</p>
      <h2>Why weight matters as much as weather</h2>
      <p>The fastest route is not always the safe one. Wind, rain and snow change hour by hour, and how much wind is too much depends on what the truck is carrying. A heavy load can be stopped by wind that a lighter truck could drive through. So SafeRoute is a truck route planner by weight and weather, not just distance.</p>
      <h2>How a route gets picked</h2>
      <p>It finds a few candidate routes, then checks the forecast at each checkpoint for the hour the truck will actually get there. Each stop gets a risk level from wind, rain and snow, adjusted for the load. The recommended route is the one with the least dangerous stretches, and the app shows the reason so a dispatcher can trust it. A time slider lets you move forward through the forecast and watch conditions change along the route.</p>
      <h2>How it is built</h2>
      <p>The frontend is React and TypeScript with Vite, drawing routes on a MapLibre map, and it is laid out separately for desktop, tablet and phone. The backend is a Django REST API that gets routes from OpenRouteService and forecasts from Open-Meteo, and the scoring rules live in plain, tested code rather than in a model.</p>
      <h2>About the demo</h2>
      <p>The demo backend runs on free hosting and goes to sleep when nobody is using it. The first load after it has been idle can be slow, so give it a moment and it will wake up.</p>
    `,
  },
  "profit-desk": {
    accent: "googleyellow",
    datePublished: "2026-11",
    keywords: ["AI profit dashboard for Shopify", "ecommerce profit analytics", "AI analyst chatbot"],
    seoTitle: "Profit Desk: AI Profit Dashboard for Shopify | Jiu Axl Tabilla",
    seoDescription: "Profit Desk is a solo project: an AI profit dashboard for Shopify stores that works out true profit, flags what to cut and answers questions in a chatbot.",
    app: {name: "Profit Desk", url: "https://profit-desk.netlify.app/", category: "BusinessApplication", os: "Web"},
    alts: [
      "Profit Desk command center showing a health score, morning brief and detected problems for a demo store",
      "Profit Desk dashboard with net profit, revenue, ad spend and where the sales go",
      "Profit Desk products table showing profit and margin per product",
      "Profit Desk Ask AI chat answering where the demo store is losing money",
      "Profit Desk advertising report comparing ad platforms against store sales",
    ],
    bodyHtml: `
      <p>Profit Desk is an AI profit dashboard I built on my own for online stores. Most owners can see revenue. Fewer can see what they actually keep once returns, discounts, fees, shipping and ad spend are taken out. Profit Desk shows that, and then tells you what to do about it.</p>
      <h2>True profit, not revenue</h2>
      <p>It connects to third-party apps, with Shopify as the live connector, and works out profit per product and per campaign after every cost. Some costs are estimates, such as payment fees and return handling, and you can edit those assumptions for each store. Where a product has no cost price the app says so, because otherwise the profit would look better than it is.</p>
      <h2>What to cut and what to push</h2>
      <p>The home page is a command center rather than a report. A monitor looks for loss-making products and ad campaigns, high return rates and ads that would pay off with more budget. Each finding becomes a short card with the reason, the steps to take and how confident it is. You approve what you want to act on, and the monitor keeps tracking it until it is fixed. This is the ecommerce profit analytics I wished I had seen on other dashboards.</p>
      <h2>An AI analyst chatbot that cannot make up numbers</h2>
      <p>There is a chatbot you can ask things like where the store is losing money. The AI never does the maths. The profit engine calculates every figure, and the model only explains and prioritises what it is given, so it cannot invent a number. It uses Groq, and falls back to Gemini if Groq does not answer.</p>
      <h2>How it is built</h2>
      <p>The frontend is Next.js with TypeScript and the backend is Django REST. Ad spend arrives through a CSV import or demo data for now, since I have not built the other ad platform connectors yet.</p>
      <h2>About the demo</h2>
      <p>The demo backend runs on free hosting and sleeps when idle, so the first load can be slow. Give it a moment.</p>
    `,
  },
  "portfolio": {
    accent: "googlered",
    schema: "TechArticle",
    datePublished: "2024-05",
    keywords: ["Google themed portfolio", "Google search style portfolio", "unique developer portfolio", "creative portfolio website"],
    seoTitle: "Google Search Style Portfolio: How This Site Is Built | Jiu Axl Tabilla",
    seoDescription: "A Google themed portfolio built as a search results page, with a working search box, knowledge panel and People Also Ask. Vue 3, Vuetify and vite-ssg.",
    bodyHtml: `
      <p>This site is a developer portfolio styled like a Google search results page. I designed and built it myself, and it is the project I would give a recruiter who wants to see how I think about the front end.</p>
      <h2>Why a search page</h2>
      <p>Recruiters search for people. So I made the portfolio a search page. The joke is the concept, and I wanted it to land in the first few seconds. After that I wanted it to get out of the way, so a visitor can find skills, experience, projects and a way to contact me without any effort.</p>
      <h2>What is on it</h2>
      <p>The navigation is a search bar with tabs for All, About Me, Case Studies, Projects, Automation, Designs, Socials, Contact and Images. The search box works, and you can try a few words to see what comes back. My profile sits in a knowledge panel on the side, the way a search engine shows a person. The About page has a People Also Ask section for the questions people really have, and a missing page gets a did-you-mean 404. There is a light and dark theme too.</p>
      <h2>How it is built</h2>
      <p>It is Vue 3 with TypeScript, Vite and Vuetify. Every page is prerendered to static HTML with vite-ssg, so crawlers and slow phones get content without waiting for JavaScript, and unhead handles the titles, descriptions, canonical links and structured data. It is deployed on Netlify, and the sitemap is generated at build time.</p>
      <h2>Why I like it</h2>
      <p>A creative portfolio website can easily turn into a gimmick. The thing I am happiest with here is that the pastiche is only a surface. Underneath it is a plain, fast, readable site, and every project has a real page with real details.</p>
    `,
  },
};

export function getArticle(id: string): ArticleEntry | undefined {
  return articles[id];
}

export function getReadingTime(id: string): number {
  const text = articles[id]?.bodyHtml.replace(/<[^>]+>/g, " ") ?? "";
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
