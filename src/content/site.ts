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

export type Review = {
  /** URL segment: /reviews/<slug>. */
  slug: string;
  name: string;
  title: string;
  /** ISO date the review was posted. */
  date: string;
  format: string;
  verified: boolean;
  /** Paragraphs, verbatim from the reviewer. */
  body: string[];
};

/**
 * Five-star reader reviews, each with its own page at /reviews/<slug>.
 * `featured` is the pull quote on the home page; `carousel` picks the home page cards.
 */
export const praise = {
  featured: {
    quote:
      "Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change by Don Owens is an excellent look at current practices and the strategies which can be used to create a better tomorrow for future generations.",
    name: "Phil Bolos",
    role: "Amazon review",
    /** Reviewer's Amazon profile; the name links here. */
    href: "https://www.amazon.com/gp/profile/amzn1.account.AFXW3HV3MUC5AOKGQU32XDTTKOFA?ref=cm_cr_dp_d_bdcrb_top",
    /** The full review this quote comes from. */
    slug: "phil-bolos",
  },
  carousel: ["phil-bolos", "amy-k", "robin", "candice-b-wilcox", "ld", "piaras", "alireads"],
  reviews: [
    {
      slug: "ld",
      name: "LD",
      title: "Very Insightful and Encouraging",
      date: "2026-06-17",
      format: "Kindle",
      verified: true,
      body: [
        "\"Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change\" is an optimistic, thought-provoking book that discusses climate change and what we can do about it. Don Owens presents complex environmental issues in a clear language you can understand, making it a great fit for everyone to read. He discusses the impact of black carbon alongside CO₂ and argues that reducing particulate emissions could significantly help protect the planet, which makes total sense. What I especially liked was the focus on practical solutions and individual responsibility, rather than fear or blame. Owens has great ideas and technology insights that gave me hope that progress is possible through smarter energy use and cleaner fuel combustion. If we work together, we can make it happen.",
      ],
    },
    {
      slug: "piaras",
      name: "Piaras",
      title: "From Despair to Action: A Game-Changer for the Planet.",
      date: "2026-06-05",
      format: "Kindle",
      verified: true,
      body: [
        "Climate change has a way of sitting heavy on you — like a clock you can hear but can't stop. Most of us toggle between doomscrolling and deliberate ignorance just to get through the day. Burn Fuel Better feels like a hand on the shoulder saying: there's actually something we can do.",
        "Don Owens doesn't traffic in despair. He zeroes in on black carbon with the kind of quiet precision that makes you lean forward in your seat — grounded in science, but never cold or clinical. There's a generosity to his thinking. He's not here to make you feel guilty; he's here to make you feel capable.",
        "What lingers most is the intimacy of the solutions. No waiting on distant policy or moonshot technology — just the combustion engines already humming in the world around us, and the real, workable fixes available right now. It's the rare book that leaves you not just informed, but genuinely lit up. Highly recommended.",
      ],
    },
    {
      slug: "alireads",
      name: "AliReads",
      title: "Raises a very important issue and talks about it effectively",
      date: "2026-06-29",
      format: "Kindle",
      verified: true,
      body: [
        "Burn Fuel Better by Don Owens is a very informative book about actions, our climate, and how to be positive about climate change. The book explains how black carbon emissions from burning fuel are affecting our climate. Carbon emissions are often ignored, but they affect our surroundings, making it warmer. They are creating health problems and must be controlled. To address this issue, the author invented a device that uses hydrogen to reduce carbon emissions; the engine burns fuel better.",
        "He addresses the rising concerns of today’s world and comes up with a solution to make things better. He gave us a very important lesson: if we strategize properly, we can take care of the environment and feel hopeful for our society, not helpless. The book is well written and proves beneficial for protecting our climate against carbon emissions.",
      ],
    },
    {
      slug: "phil-bolos",
      name: "Phil Bolos",
      title: "Great ideas with lots of evidence",
      date: "2026-06-11",
      format: "Kindle",
      verified: true,
      body: [
        "Burn Fuel Better: From Helpless to Hopeful in the Race Against Climate Change by Don Owens is an excellent look at current practices and the strategies which can be used to create a better tomorrow for future generations. Specifically the book focuses on types of modifications which can be done to engines that lower or even eliminate the amount of carbon emissions entering our atmosphere, and how those emissions are replaced with oxygen: one of the key components of life here on Earth. The author provides loads of research which support his claims and show evidence to convince even the most skeptical reader that their is a valid argument in these pages. The author also does a great job of showing us that we need to make changes right now if we are going to save Earth as we know it. The time for arguing in committees has come to an end, and the time for action has now begun.",
      ],
    },
    {
      slug: "amy-k",
      name: "Amy K.",
      title: "A Practical Call to Rethink Our Impact on the Planet",
      date: "2026-06-09",
      format: "Kindle",
      verified: true,
      body: [
        "Burn Fuel Better presents a direct and urgent look at the climate crisis, emphasizing the need for immediate action rather than long-term promises. Don Owens explores how current approaches may fall short and introduces practical, science-based solutions aimed at reducing harmful emissions like black carbon. Centered on an unexpected discovery in fuel efficiency, the book encourages readers to consider new ways of addressing environmental damage today, offering a hopeful path toward meaningful change through real-world application.",
      ],
    },
    {
      slug: "robin",
      name: "Robin",
      title: "A Different Perspective on Climate Change",
      date: "2026-06-10",
      format: "Kindle",
      verified: true,
      body: [
        "Climate change is one of those topics that can leave you feeling overwhelmed, so I appreciated how this book focuses on possible solutions instead of just telling us how bad things are. I wasn't familiar with the discussion around black carbon before reading this, and it definitely gave me something new to think about. What I liked most was the hopeful tone. Don Owens presents his ideas in a way that's easy to follow and encourages readers to believe that progress is still possible. Whether or not you agree with every point, it's hard not to appreciate a book that leaves you feeling a little more optimistic about the future.",
      ],
    },
    {
      slug: "candice-b-wilcox",
      name: "Candice B Wilcox",
      title: "A way to understand fuel",
      date: "2026-07-23",
      format: "Kindle",
      verified: true,
      body: [
        "When you see a cover like this; with a globe and oil on it you wonder why the oil is covering the globe. This book, Burn Fuel better by Don Owens is a valuable book. In today's society fuel is a topic talked about in many circles. When I read that Black Carbon can have negative consequences to the environment I was curious. I was curious to see where and how this culprit was affecting the environment. This read has a lot of details in it which helps individuals understand the damage it has caused. I found this book to be valuable.",
      ],
    },
  ] satisfies Review[],
};

/**
 * Professional coverage on /reviews. `review` is an independent, rated review; quotes are verbatim.
 * `press` items are features (e.g. press releases), shown with their headline only, never as praise.
 */
export const professional = {
  review: {
    outlet: "Readers' Favorite",
    logo: { src: "/images/readers-favorite.png", width: 430, height: 66 },
    reviewer: "Luwi Nyakansaila",
    rating: 5,
    date: "2026-08-26",
    href: "https://readersfavorite.com/book-review/burn-fuel-better",
    pull: "This is a wonderful read that empowers us to actively preserve the planet and achieve the clean and green world that we all hope for.",
    excerpt: [
      "Burn Fuel Better not only gives a practical guide on how we can tackle the climate crisis, but it also gives hope to anyone who feels like the world is doomed due to global warming.",
      "Don Owens does a great job of explaining where we are failing, but also praises the successes we have made in trying to solve this problem.",
    ],
  },
  press: [
    {
      outlet: "Motive Post",
      logo: { src: "/images/motivepost.png", width: 1863, height: 296 },
      kind: "Press release via Pinion Newswire",
      headline: "Burn Fuel Better: A Practical Path from Climate Anxiety to Climate Action",
      date: "2026-06-26",
      href: "https://motivepost.com/2026/06/26/burn-fuel-better-a-practical-path-from-climate-anxiety-to-climate-action/",
    },
  ],
};

export const getReview = (slug: string) => praise.reviews.find((r) => r.slug === slug);

/** Format a review's ISO date the way the reviewer saw it, e.g. "June 17, 2026". */
export const reviewDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`)
  );

/** Signup form copy (the footer's "Stay in the loop" form, which also sends Chapter One). */
export const freeChapter = {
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
