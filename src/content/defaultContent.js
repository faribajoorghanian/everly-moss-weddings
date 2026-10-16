/**
 * The single source of truth for all editable website content.
 *
 * These values render the public site exactly as designed. The admin panel
 * edits a copy of this object (persisted through src/content/persistence.js),
 * and public components read whatever the ContentProvider currently holds.
 *
 * Rich text convention: wrap words in *asterisks* to render them in italic
 * (the site's serif accent), e.g. "How we can *help*".
 */

export const defaultContent = {
  version: 1,

  brand: {
    name: "Everly & Moss",
    tag: "Weddings",
  },

  nav: [
    { id: "about", label: "About", href: "#about" },
    { id: "services", label: "Services", href: "#services" },
    { id: "approach", label: "Our Approach", href: "#approach" },
    { id: "journal", label: "Journal", href: "#journal" },
    { id: "contact", label: "Contact", href: "#contact" },
  ],

  headerCta: { label: "Inquire", href: "#contact" },

  hero: {
    kicker: "New York · Europe · Worldwide",
    title: "Weddings, thoughtfully planned.",
    titleAccent: "Beautifully remembered.",
    description:
      "Boutique wedding planning and event design for celebrations filled with intention, atmosphere, and effortless beauty.",
    image: "/images/hero.jpg",
    imageAlt:
      "A couple in evening light, standing close together outdoors at golden hour",
    primaryCta: { label: "Start Your Story", href: "#contact" },
    secondaryCta: { label: "Explore Our Approach", href: "#approach" },
  },

  intro: {
    eyebrow: "The Studio",
    title: "Your day should feel *like you.*",
    paragraphs: [
      "Everly & Moss works closely with a small number of couples each season — listening first, designing with intention, and shaping weddings that feel personal rather than produced. We care about the atmosphere of a room, the weight of a linen napkin, and the pause between one moment and the next.",
      "Everything we plan begins with your story: how you met, what you love, who matters most. From there, we build a celebration around it — beautiful, unhurried, and quietly considered down to the last detail.",
    ],
    link: { label: "More About the Studio", href: "#about" },
  },

  services: {
    eyebrow: "What We Do",
    title: "How we can *help*",
    lede: "Three ways of working, each shaped around the couple — whether the celebration is still a sketch on paper or nearly ready to unfold.",
    bannerImage: "/images/services.jpg",
    bannerAlt:
      "A candlelit dinner table set with wine glasses and beautifully plated dishes",
    items: [
      {
        id: "svc-1",
        title: "Full-Service Planning",
        summary:
          "From the first idea to the final dance, we oversee every detail of your celebration.",
        detail:
          "Budgets and timelines, venues and vendors, guest experience and etiquette — held together by a plan that feels calm from the day we begin.",
        image: "",
        linkLabel: "",
        linkHref: "",
      },
      {
        id: "svc-2",
        title: "Event Design",
        summary:
          "Thoughtful visual direction, florals, tablescapes, lighting and atmosphere designed around your story.",
        detail:
          "We develop a considered palette, materials and mood, then bring trusted artisans together to compose a celebration that feels entirely yours.",
        image: "",
        linkLabel: "",
        linkHref: "",
      },
      {
        id: "svc-3",
        title: "Wedding Weekend Coordination",
        summary:
          "A seamless experience for couples who have planned their celebration but want an experienced team to bring it all together.",
        detail:
          "In the final months we take the reins — confirming every arrangement and quietly directing the weekend so you can simply be present.",
        image: "",
        linkLabel: "",
        linkHref: "",
      },
    ],
  },

  weddings: {
    eyebrow: "Selected Work",
    title: "Featured *weddings*",
    lede: "A few celebrations we have had the honour of shaping — each one distinct, each one true to the couple at its centre.",
    linkLabel: "View the Celebration",
    linkHref: "#contact",
    items: [
      {
        id: "wed-1",
        name: "The Garden House",
        meta: "Countryside · Late Summer · 120 Guests",
        description:
          "A romantic countryside celebration surrounded by olive trees and late-summer light. Dinner was served under the trees as the sun dipped low, and dancing carried on until the lanterns burned low.",
        image: "/images/wedding-garden.jpg",
        imageAlt:
          "A couple dancing beneath falling petals at a garden celebration in the early evening",
      },
      {
        id: "wed-2",
        name: "The Coastal Table",
        meta: "Seaside · Intimate · 40 Guests",
        description:
          "An intimate seaside wedding inspired by natural textures and Mediterranean evenings — a single long table set just above the tide, linen and stone, salt in the air.",
        image: "/images/wedding-coastal.jpg",
        imageAlt:
          "An outdoor wedding dinner table set with wildflowers and rustic place settings",
      },
      {
        id: "wed-3",
        name: "The Old Estate",
        meta: "Historic Villa · Autumn · 90 Guests",
        description:
          "A timeless celebration in a historic European villa. Candlelight on stone, a string quartet beneath frescoes, and a terrace dinner that drifted late into the night.",
        image: "/images/wedding-estate.jpg",
        imageAlt:
          "A wedding ceremony beneath a draped pergola in the gardens of a historic estate",
      },
    ],
  },

  approach: {
    eyebrow: "Our Approach",
    title: "A considered approach *to celebration.*",
    steps: [
      {
        id: "stg-1",
        name: "Discover",
        description:
          "We listen, understand your vision and learn what matters most to you.",
      },
      {
        id: "stg-2",
        name: "Design",
        description:
          "We translate your ideas into a cohesive visual and experiential direction.",
      },
      {
        id: "stg-3",
        name: "Refine",
        description:
          "Every detail is thoughtfully considered, from the smallest element to the overall atmosphere.",
      },
      {
        id: "stg-4",
        name: "Celebrate",
        description:
          "You enjoy the experience while we take care of everything behind the scenes.",
      },
    ],
  },

  about: {
    eyebrow: "The Studio",
    title: "A boutique studio for *considered* celebrations",
    lede: "Everly & Moss was founded on a simple belief: a wedding should feel like the couple it belongs to. We take on a small number of celebrations each season so that nothing is rushed and nothing is lost — listening closely, planning carefully, and designing with intention from the first conversation to the final farewell.",
    second:
      "Over the years we have built enduring relationships with the makers, growers and venues that bring a celebration to life — and we bring that circle to every couple we work with.",
    image: "/images/about.jpg",
    imageAlt:
      "A wedding tablescape in soft natural light with candles, glassware and garden florals",
    caption:
      "Intimate by design — most celebrations we plan host fewer than one hundred and fifty guests.",
    values: [
      {
        id: "val-1",
        title: "Personal attention",
        body: "A limited number of weddings each year means every couple receives our full care.",
      },
      {
        id: "val-2",
        title: "Intentional design",
        body: "Nothing is decorative for its own sake — every element earns its place in the story.",
      },
      {
        id: "val-3",
        title: "Calm, organised planning",
        body: "Clear timelines and quiet logistics keep the process as graceful as the day itself.",
      },
      {
        id: "val-4",
        title: "Trusted collaborators",
        body: "Florists, chefs and photographers we know personally, gathered around your vision.",
      },
    ],
  },

  journal: {
    eyebrow: "The Journal",
    title: "Notes on *celebration*",
    lede: "Occasional writing from the studio — planning notes, design observations, and ideas to sit with.",
    readMoreLabel: "Read Article",
    emptyMessage: "New stories are on their way — please check back soon.",
    posts: [
      {
        id: "post-1",
        title: "How to Create a Wedding That Feels Like You",
        category: "Planning Notes",
        tags: ["planning", "vision"],
        date: "Spring 2026",
        sortDate: "2026-03-12",
        status: "published",
        excerpt:
          "The questions we ask every couple before a single detail is chosen — and why the answers matter more than any trend.",
        content:
          "Before we choose a venue or a palette, we sit down with every couple and ask the same gentle questions: when you picture the day, what do you hear? Who is in the room? What moment do you most want to remember?\n\nThe answers rarely mention chair covers or font pairings. They mention laughter, candlelight, a father's toast, a song from a first date. Design that grows from those answers always feels personal — and never like a template.",
        image: "/images/journal-1.jpg",
        imageAlt: "A couple's hands with wedding rings, resting close together",
      },
      {
        id: "post-2",
        title: "The Art of an Intimate Celebration",
        category: "Design",
        tags: ["intimate", "design"],
        date: "Summer 2026",
        sortDate: "2026-06-20",
        status: "published",
        excerpt:
          "Smaller weddings are not lesser weddings. On atmosphere, generosity, and the quiet luxury of a room full of the right people.",
        content:
          "A guest list is a design decision. Forty guests around one long table creates a warmth that no ballroom can manufacture: every toast heard by every guest, every course served as an act of care.\n\nIntimacy is not about what you cut — it is about what you can then give. Longer dinners, better wine, a single extraordinary musician, time to speak with everyone who came for you.",
        image: "/images/journal-2.jpg",
        imageAlt: "Guests gathered at an elegant candlelit dinner table",
      },
      {
        id: "post-3",
        title: "Choosing a Wedding Palette That Lasts Beyond Trends",
        category: "Design",
        tags: ["palette", "colour"],
        date: "Autumn 2026",
        sortDate: "2026-09-28",
        status: "published",
        excerpt:
          "Colour is memory. How to choose tones that will still feel like you when you look back in twenty years.",
        content:
          "Trend palettes date quickly. The ones that endure are rooted in something real: the sage on the hillside where you got engaged, the sand of a beach you return to every year, the cream of your grandmother's tablecloth.\n\nStart with a place or an object you love, pull three tones from it, and let the flowers do the rest.",
        image: "/images/journal-3.jpg",
        imageAlt:
          "A soft bouquet of cream and blush garden roses with trailing greenery",
      },
    ],
  },

  finalCta: {
    eyebrow: "Begin",
    title: "Let's create something *unforgettable.*",
    description:
      "Tell us a little about your celebration, and let's begin there.",
    buttonLabel: "Inquire About Your Wedding",
    buttonHref: "mailto:hello@everlyandmoss.com",
    note: "We respond personally to every inquiry within two working days.",
  },

  footer: {
    wordmark: "Everly & Moss Weddings",
    tagline: "Boutique Wedding Planning & Event Design",
    email: "hello@everlyandmoss.com",
    instagram: "https://instagram.com",
    location: "New York · Europe · Worldwide",
    copyrightName: "Everly & Moss Weddings",
    credit: "A fictional studio created for demonstration.",
  },
};

/** Media library entries shipped with the site (public/images). */
export const bundledMedia = [
  { url: "/images/hero.jpg", label: "Hero — couple at golden hour" },
  { url: "/images/services.jpg", label: "Candlelit dinner table" },
  { url: "/images/wedding-garden.jpg", label: "Garden House — dancing couple" },
  { url: "/images/wedding-coastal.jpg", label: "Coastal Table — dinner scene" },
  { url: "/images/wedding-estate.jpg", label: "Old Estate — pergola ceremony" },
  { url: "/images/about.jpg", label: "About — tablescape details" },
  { url: "/images/journal-1.jpg", label: "Journal — rings close-up" },
  { url: "/images/journal-2.jpg", label: "Journal — candlelit table" },
  { url: "/images/journal-3.jpg", label: "Journal — bouquet" },
];
