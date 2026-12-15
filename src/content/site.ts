/**
 * Single source of truth for all site copy, links, and assets.
 *
 * Anything tagged `TODO(content)` is a placeholder. Replace it with Don's
 * real copy, photos, reviews, or links. Find them all with:
 *   grep -rn "TODO(content)" src
 */

export const site = {
  name: "Burn Fuel Better",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://burnfuelbetter.com", // TODO(content): production domain
  author: "Don Owens",
  tagline: "From helpless to hopeful in the race against climate change",
  description:
    "Burn Fuel Better by Don Owens is a practical, engineer's guide to climate change: how we can cut emissions from the fuels we already burn, starting now.",
  credential: "Patent-owning engineer, lawyer, and climate change crusader",
  email: {
    general: "hello@burnfuelbetter.com", // TODO(content)
    media: "media@burnfuelbetter.com", // TODO(content)
    speaking: "speaking@burnfuelbetter.com", // TODO(content)
  },
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO(content)
    { label: "X", href: "https://x.com/" }, // TODO(content)
    { label: "Instagram", href: "https://www.instagram.com/" }, // TODO(content)
  ],
} as const;

export const nav = [
  { label: "The Book", href: "/book" },
  { label: "About Don", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Media", href: "/media" },
  { label: "Contact", href: "/contact" },
] as const;

export const book = {
  title: "Burn Fuel Better",
  subtitle: "From Helpless to Hopeful in the Race Against Climate Change",
  cover: { src: "/images/cover.webp", width: 1000, height: 1500 },
  amazon: {
    // TODO(content): real Amazon product URLs
    primary: "https://www.amazon.com/s?k=Burn+Fuel+Better+Don+Owens",
    formats: [
      { label: "Paperback", href: "https://www.amazon.com/s?k=Burn+Fuel+Better+Don+Owens" },
      { label: "Kindle", href: "https://www.amazon.com/s?k=Burn+Fuel+Better+Don+Owens+kindle" },
    ],
  },
  // TODO(content): ISBN, page count, publication date, publisher
  details: [
    { label: "Format", value: "Paperback & Kindle" },
    { label: "Genre", value: "Climate · Science · Energy" },
    { label: "Author", value: "Don Owens" },
  ],
  hook: "We are not going to stop burning fuel tomorrow. So let's burn it better.",
  // TODO(content): official synopsis
  synopsis: [
    "Climate change has a messaging problem. We are told the situation is catastrophic, then handed solutions that sound decades away, politically impossible, or too expensive for anyone but governments to attempt. The result is a world full of people who care deeply and feel completely powerless.",
    "Don Owens has spent his career at the intersection of engineering and law. In Burn Fuel Better, he cuts through the noise with a simple premise: the fuels the world burns today will keep burning for years, so the fastest, most practical climate win is to burn them far more cleanly and efficiently while the long-term transition catches up.",
    "Clear, candid, and grounded in real engineering, this book replaces dread with a plan. You will understand where emissions come from, which fixes are ready now, and how individuals, businesses, and policymakers can push them forward.",
  ],
  audience: [
    {
      title: "The climate-anxious",
      body: "You care about the planet but the headlines leave you numb. This book gives you a realistic reason for hope.",
    },
    {
      title: "Engineers & operators",
      body: "You run plants, fleets, or facilities. You'll find practical efficiency levers that cut emissions and costs at the same time.",
    },
    {
      title: "Leaders & policymakers",
      body: "You need solutions that work inside today's economics and politics, not in an ideal world.",
    },
  ],
  // TODO(content): real chapter list
  chapters: [
    {
      title: "Helpless by Design",
      body: "Why the way we talk about climate change leaves most people frozen, and how to break the cycle.",
    },
    {
      title: "The Fire We Can't Put Out",
      body: "Fossil fuels still power most of the world. Why that won't change overnight, and why that's not the end of the story.",
    },
    {
      title: "Combustion, Explained",
      body: "An engineer's plain-English tour of what happens when fuel burns, and where the waste hides.",
    },
    {
      title: "The Efficiency Dividend",
      body: "How burning fuel better cuts emissions and costs together, so the economics finally work for the planet.",
    },
    {
      title: "From Patent to Practice",
      body: "What it takes to move a cleaner technology from the lab into the real world.",
    },
    {
      title: "Law, Policy, and Leverage",
      body: "The legal and regulatory moves that speed adoption instead of stalling it.",
    },
    {
      title: "Hopeful, With a Plan",
      body: "What you can do this year, as an individual, a business, or a community.",
    },
  ],
} as const;

/** Home page "Inside the book" takeaways. TODO(content): align with the book's real key ideas. */
export const takeaways = [
  {
    n: "01",
    title: "The fuel isn't going away overnight",
    body: "Most of the world's energy still comes from burning fuel. Pretending otherwise wastes the decade we have.",
  },
  {
    n: "02",
    title: "Waste is the hidden emission",
    body: "Incomplete, inefficient combustion pours avoidable carbon into the air every second. That's the opportunity.",
  },
  {
    n: "03",
    title: "Cleaner can also be cheaper",
    body: "Burning fuel better saves money. When climate action pays for itself, adoption stops being a fight.",
  },
  {
    n: "04",
    title: "Engineering beats despair",
    body: "Real, patented, field-tested technology already exists. The bottleneck is awareness and will.",
  },
  {
    n: "05",
    title: "Policy can pull, not just push",
    body: "Smart incentives move faster than mandates. A lawyer's view of where the leverage really is.",
  },
  {
    n: "06",
    title: "Hope is a strategy",
    body: "People act when they believe action matters. This book gives you the evidence that it does.",
  },
] as const;

/**
 * Climate stats for the "Helpless" section. Every figure needs a source.
 * TODO(content): confirm these match the figures Don uses in the book.
 */
export const stats = [
  {
    value: 38.1,
    decimals: 1,
    suffix: "B",
    unit: "tonnes",
    label: "of fossil CO₂ projected to be emitted worldwide in 2025, a new record.",
    source: "Global Carbon Budget 2025",
    sourceUrl: "https://globalcarbonbudget.org/fossil-fuel-co2-emissions-hit-record-high-in-2025/",
  },
  {
    value: 80,
    decimals: 0,
    suffix: "%",
    unit: "",
    label: "of the world's energy still comes from burning coal, oil, and gas.",
    source: "International Energy Agency",
    sourceUrl: "https://www.iea.org/",
  },
  {
    value: 4,
    decimals: 0,
    suffix: " yrs",
    unit: "",
    label: "is roughly how long the remaining 1.5°C carbon budget lasts at today's emission levels.",
    source: "Global Carbon Budget 2025",
    sourceUrl: "https://globalcarbonbudget.org/fossil-fuel-co2-emissions-hit-record-high-in-2025/",
  },
] as const;

export const author = {
  name: "Don Owens",
  /** Full name with title, used where he is introduced formally (the About page). */
  formalName: "Dr. Donald Owens",
  portrait: { src: "/images/don-owens.png", width: 581, height: 640 } as null | {
    src: string;
    width: number;
    height: number;
  },
  credential: "Patent-owning engineer, lawyer, and climate change crusader",
  // TODO(content): official short bio
  bioShort:
    "Don Owens is an engineer, patent holder, and attorney who has spent his career turning technical ideas into real-world results. Burn Fuel Better is his practical, hopeful answer to climate paralysis.",
  // TODO(content): official long bio
  bioLong: [
    "Dr. Donald Owens is a leading expert in hydrogen-related engine and energy technologies.",
    "The author of the book, Burn Fuel Better, Mr. Owens has dedicated the past decade to creating a customized hydrogen solution that is now broadly applicable – the LeefH2. Mr. Owens owns 19 patents and has personally tested and verified his technology in laboratories approved by the U.S. Environmental Protection Agency.",
    "Previously, Mr. Owens was CEO of Business Internet Systems (BIS). In the late 00s, he launched a first-of-its-kind online platform that serviced the significant business card printing needs of the U.S. Congress, the Executive Office, and the Department of State. He also spearheaded early web and networked database optimization for the U.S. Census Bureau.",
    "After receiving a law degree from Georgetown University, he began his career as a patent attorney for Western Electric and Bell Labs. He received an engineering degree at General Motors Institute (now Kettering University).",
    "Burn Fuel Better brings that experience together. It's written for anyone who has felt helpless about climate change and is ready to trade dread for a practical plan.",
  ],
  // TODO(content): real numbers
  highlights: [
    { value: "Engineer", label: "Trained to measure, not guess" },
    { value: "Inventor", label: "Patent-owning innovator" },
    { value: "Lawyer", label: "Fluent in policy & IP" },
  ],
  // TODO(content): real career timeline
  timeline: [
    {
      year: "Early career",
      title: "Engineer in the field",
      body: "Hands-on engineering work, where results are measured, not promised.",
    },
    {
      year: "Invention",
      title: "Patent holder",
      body: "Turns ideas into patented technology and learns what it takes to bring it to market.",
    },
    {
      year: "Law",
      title: "Attorney",
      body: "Practices law to understand the regulatory and IP forces that decide which technologies scale.",
    },
    {
      year: "Today",
      title: "Author & advocate",
      body: "Writes Burn Fuel Better and speaks on practical, near-term climate action.",
    },
  ],
} as const;

/** Reader reviews. `quotes` are review headlines shown in the carousel. */
export const praise = {
  featured: {
    quote:
      "Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change by Don Owens is an excellent look at current practices and the strategies which can be used to create a better tomorrow for future generations.",
    name: "Phil Bolos",
    role: "Amazon review",
    /** Reviewer's Amazon profile; the name links here. */
    href: "https://www.amazon.com/gp/profile/amzn1.account.AFXW3HV3MUC5AOKGQU32XDTTKOFA?ref=cm_cr_dp_d_bdcrb_top",
  },
  quotes: [
    { quote: "Great ideas with lots of evidence", name: "Phil Bolos" },
    { quote: "A Practical Call to Rethink Our Impact on the Planet", name: "Amy K." },
    { quote: "A Different Perspective on Climate Change", name: "Robin" },
    { quote: "A way to understand fuel", name: "Candice B Wilcox" },
  ],
} as const;

export const freeChapter = {
  eyebrow: "Free chapter",
  title: "Read the first chapter free",
  body: "Get Chapter One delivered to your inbox, plus occasional notes from Don on practical climate wins. No spam, unsubscribe anytime.",
  cta: "Send me the chapter",
  success: "Check your inbox. Chapter One is on its way.",
} as const;

/** Media kit. TODO(content): real files and appearances. */
export const media = {
  /** Interviews and features on YouTube, shown as a 3×3 gallery on /media. */
  videos: [
    { id: "QUczz0RGlqc", title: "Don Owens Burn Fuel Better | Official Book Trailer", channel: "Inks & Bindings" },
    { id: "Gptp_PmXjiA", title: "The Spotlight Network on Burn Fuel Better by Don Owens", channel: "The Spotlight Network" },
    { id: "38kKbf-rdU0", title: "Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change by Don Owens", channel: "Inks & Bindings" },
    { id: "IYqlgTolpww", title: "Don Owens on Black Carbon and the Fight Against Climate Change", channel: "Mission Matters Innovation with Adam Torres" },
    { id: "URv6a_JgarE", title: "Don Owens - Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change.", channel: "TWIAtv" },
    { id: "Hi-O8IDToZE", title: "Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change by Don Owens", channel: "Chris Voss" },
    { id: "AIhlWzGBZgU", title: "Nothing Like a Good Book E81: Donald Owens", channel: "Mark Bishop Media" },
    { id: "mLlVh7JRMqo", title: "Don Owens - Patent Ownership | Lawyer | Climate Change S:1 Ep:44", channel: "RISE Urban Nation" },
    { id: "3HPV_Wxct7w", title: "Climate Advocacy w/ Don Owens, CEO @ HNO Green Fuels", channel: "Plan B Success" },
  ],
  topics: [
    "Why climate messaging leaves people paralyzed, and how to fix it",
    "The case for burning fuel better while the energy transition scales",
    "How efficiency turns climate action into a cost saving",
    "From patent to market: why good clean tech stalls",
    "What law and policy can do to speed adoption",
    "Practical steps individuals and businesses can take this year",
  ],
  questions: [
    "What does 'burn fuel better' mean in practical terms?",
    "Isn't focusing on fossil fuels a distraction from renewables?",
    "Why did an engineer go to law school, and how did that shape the book?",
    "What's one change a business could make this quarter?",
    "How do you stay hopeful when the data looks so bad?",
  ],
  appearances: [] as { outlet: string; title: string; href: string; date: string }[], // TODO(content)
} as const;
