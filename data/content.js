/*
  CONTENT FILE: edit the text inside the quotes, save, and refresh the page.
  Keep the commas, quotes and brackets exactly as they are.
  (This is the same format as JSON, saved as .js so the site also works when you double-click index.html.)
  photo: put a picture in the assets folder and write its path, e.g. "assets/praveen.jpg"
*/
var PROFILE = { first: "Praveen", last: "P K", initials: "PK", resumeUrl: "assets/Praveen_PK_CV.pdf", photo: "" };

var PROJECTS = [
  { title: "Cucumba Beauty Salon", badge: "SEO case study", warm: false, thumb: "map",
    short: "SEO case study for a beauty salon covering organic search, local SEO, content marketing and performance reporting.",
    tags: ["Local SEO", "Content", "Reporting", "GBP"],
    about: "A full SEO case study for a beauty salon, written up as a portfolio document.",
    steps: ["Organic search optimisation", "Local SEO", "Content marketing", "Performance reporting"],
    link: "assets/Cucumba_SEO_Case_Study_Report.pdf", linkLabel: "View portfolio" },
  { title: "I HUB Digital Technologies", badge: "Local SEO", warm: true, thumb: "line",
    short: "Website SEO and local search optimisation for a Kochi-based digital technologies company.",
    tags: ["On-page", "Off-page", "Local SEO"],
    about: "A website SEO and local search project for a Kochi-based digital technologies company, written up as a portfolio document.",
    steps: ["On-page SEO", "Off-page SEO", "Local SEO"],
    link: "assets/IHUB_SEO_Case_Study_Report.pdf", linkLabel: "View portfolio" },
  { title: "Mobiworld", badge: "WooCommerce", warm: false, thumb: "browser",
    short: "A responsive WordPress e-commerce store built from scratch and optimised for search with Rank Math.",
    tags: ["WordPress", "WooCommerce", "Elementor", "Rank Math"],
    about: "A live e-commerce store built and launched from scratch, with on-page SEO planned around high-intent search terms.",
    steps: ["Built a fully responsive store with custom themes, Elementor and plugins", "Optimised navigation and UI layout", "Mapped high-intent search terms with Rank Math and Google Keyword Planner", "Worked to improve indexing and organic visibility"],
    link: "http://mobiworld.page.gd/?i=3", linkLabel: "View site" },
  { title: "Ladder Cinemas", badge: "WordPress", warm: true, thumb: "gauge",
    short: "A responsive WordPress website for a cinema and entertainment brand, with on-page SEO and speed work.",
    tags: ["WordPress", "On-page SEO", "Page speed", "Responsive"],
    about: "A live website for a cinema and entertainment brand with a modern layout for desktop and mobile.",
    steps: ["Developed a responsive WordPress site with a modern layout", "Applied on-page SEO best practices", "Optimised page speed and overall performance", "Improved search visibility and browsing experience"],
    link: "http://laddercinemas.free.nf/", linkLabel: "View site" },
{ title: "Pixeltoonz Academy", badge: "20 of 25 keywords on page 1", warm: false, thumb: "line",
    short: "Monthly SEO report for a film and media design academy in Kochi, covering course and location keywords, Search Console, GA4 and Google AI Mode visibility.",
    tags: ["Keyword tracking", "Search Console", "GA4", "Backlinks", "AI Mode"],
    about: "A 28-day SEO performance report (27 June to 27 July 2026) for Pixeltoonz Academy of Film and Media Design, Kochi, focused on course-related and location-based searches.",
    steps: ["20 of 25 tracked keywords on page 1, with 8 in the top 3", "311 clicks and 16.4K impressions in Search Console", "Organic Search had the highest engagement rate (65.68%) of the main traffic channels", "Appeared in Google AI Mode for 3 target queries", "Indexing checks, blog publishing, and backlink building"],
    link: "assets/Pixeltoonz_SEO_Case_Study_Report.pdf", linkLabel: "Read the report" },
  { title: "Dr Sujith Ovallath", badge: "12 of 14 keywords on page 1", warm: true, thumb: "map",
    short: "Monthly SEO report for a neurologist and Deep Brain Stimulation specialist in Kerala, covering local and national treatment keywords and patient-education content.",
    tags: ["Healthcare SEO", "Local SEO", "Content", "Search Console", "GA4"],
    about: "A September 2026 SEO performance report for the website of a senior consultant neurologist and Parkinson's and DBS specialist, prepared at Eminent Soft Technologies.",
    steps: ["12 of 14 tracked keywords on page 1, with 5 in position 1", "Clicks up 66.7% (105 to 175) and CTR up from 2.9% to 4.0% versus the previous 28 days", "Organic Search brought 86.81% of website users", "Published 18 content pieces across the client site, Tumblr, Medium and other platforms"],
    link: "assets/Sujith_SEO_Case_Study_Report.pdf", linkLabel: "Read the report" }
];

var THUMBS = {
  line: '<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g stroke="var(--line)" stroke-width="1"><path d="M0 25h200M0 50h200M0 75h200"/></g><path d="M10 82 L45 70 L80 74 L115 48 L150 38 L190 14" fill="none" stroke="var(--brand)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 82 L45 70 L80 74 L115 48 L150 38 L190 14 V100 H10Z" fill="var(--brand)" opacity=".12"/><circle cx="190" cy="14" r="5" fill="var(--accent)"/></svg>',
  map: '<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g fill="none" stroke="var(--brand)" opacity=".35"><circle cx="100" cy="58" r="14"/><circle cx="100" cy="58" r="28"/><circle cx="100" cy="58" r="44"/></g><path d="M100 22c-9 0-16 7-16 16 0 12 16 28 16 28s16-16 16-28c0-9-7-16-16-16z" fill="var(--accent)"/><circle cx="100" cy="38" r="6" fill="var(--surface)"/></svg>',
  browser: '<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect x="30" y="14" width="140" height="76" rx="8" fill="var(--surface)" stroke="var(--line)" stroke-width="2"/><path d="M30 30h140" stroke="var(--line)" stroke-width="2"/><g fill="var(--accent)"><circle cx="40" cy="22" r="2.5"/><circle cx="48" cy="22" r="2.5" opacity=".6"/><circle cx="56" cy="22" r="2.5" opacity=".35"/></g><rect x="42" y="40" width="40" height="40" rx="5" fill="var(--brand)" opacity=".25"/><rect x="90" y="40" width="68" height="8" rx="4" fill="var(--brand)"/><rect x="90" y="56" width="56" height="6" rx="3" fill="var(--line)"/><rect x="90" y="68" width="40" height="10" rx="5" fill="var(--accent)"/></svg>',
  gauge: '<svg viewBox="0 0 200 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M50 78a50 50 0 0 1 100 0" fill="none" stroke="var(--line)" stroke-width="12" stroke-linecap="round"/><path d="M50 78a50 50 0 0 1 82-38" fill="none" stroke="var(--brand)" stroke-width="12" stroke-linecap="round"/><path d="M100 78 L124 48" stroke="var(--accent)" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="78" r="6" fill="var(--accent)"/></svg>'
};

/* Levels: S = Strong, C = Confident, L = Learning */
var LEVELS = { S: ["Strong", 88], C: ["Confident", 72], L: ["Learning", 55] };
var SKILLS = {
  "SEO": [["On-page SEO", "S"], ["Keyword research", "S"], ["Rank Math", "S"], ["Competitor analysis", "C"], ["Off-page SEO", "C"], ["MOZ", "C"], ["Answer Engine Optimization (AEO)", "L"]],
  "Web & E-commerce": [["WordPress management", "S"], ["Elementor page builder", "S"], ["WooCommerce store setup", "S"], ["Landing page creation", "C"], ["Product and catalog management", "C"]],
  "Social & Ads": [["Social media strategy", "C"], ["Meta Business Suite", "C"], ["Meta Ads Manager", "C"], ["Campaign creation", "C"], ["Facebook and Instagram pages", "C"], ["LinkedIn page management", "C"]],
  "Analytics & Content": [["Google Analytics (GA4)", "C"], ["Google Search Console", "C"], ["Google Business Profile", "C"], ["Google Keyword Planner", "S"], ["AI-assisted content writing", "C"], ["Canva graphic design", "C"]]
};

/* Certificates: [issuer, title, image path]. Example image path: "assets/google-cert.jpg" (leave "" for none) */
var CERTS = [
  ["Google Digital Skillshop", "Fundamentals of Digital Marketing", "assets/google_cert.jpeg"],
  ["Edure Pvt Ltd", "Diploma in Digital Marketing", "assets/edure_DM.jpeg"]
];

