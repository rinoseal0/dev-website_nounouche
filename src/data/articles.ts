export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  image: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishDate: string;
  readTime: string;
  isCoverStory?: boolean;
  isTrending?: boolean;
  tags: string[];
}

export const ARTICLES_DATA: Article[] = [
  {
    id: "1",
    slug: "the-multi-hyphenate-muse-iman-mkhwanazi-redefines-power",
    title: "The Multi-Hyphenate Muse: Iman Mkwanazi Redefines Power!",
    category: "Fashion",
    excerpt: "There was a time when South African models lived in a box defined by others. Iman Mkwanazi is shattering that template, carving a path as a creative director, businesswoman, and modern cultural icon.",
    content: `
      <p class="lead text-xl font-serif text-gray-800 dark:text-gray-200 mb-6 font-medium leading-relaxed">
        There was a time when South African models lived in a box defined strictly by designers and runway directors. Iman Mkwanazi is shattering that template entirely, carving a historic path as a multi-hyphenate creative force, astute businesswoman, and cultural icon.
      </p>
      
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        In our exclusive cover feature, Iman sits down with Nounouche to discuss how the industry is evolving and why owning her narrative was the most courageous decision of her career. "We are no longer just faces or clothes hangers," she remarks with a sharp, piercing look that has graced countless global campaigns. "We are creative directors, investors, and community leaders."
      </p>

      <blockquote class="border-l-4 border-indigo-600 pl-4 py-2 my-6 italic text-lg font-serif text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-800/50 pr-4 rounded-r">
        "Power isn't given to you. It is something you claim when you decide that you are the sole author of your own story."
      </blockquote>

      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        Over the past decade, South Africa's creative economy has transformed from a localized movement to a major global exporter of style, aesthetics, and sound. Mkwanazi has been at the forefront of this shift, ensuring that the monetary and creative value of these productions remains in African hands.
      </p>

      <h3 class="text-2xl font-bold font-serif my-6 text-gray-900 dark:text-white">Redefining the Modern Creative Economy</h3>
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        Through her creative agency, she has collaborated with local artisans, pairing contemporary street-level grit with high-luxury editorial standards. It is this unique aesthetic fusion that has caught the eye of international houses while remaining deeply rooted in Johannesburg's cultural heartbeat.
      </p>
    `,
    image: "/images/iman_mkhwanazi.jpg",
    author: {
      name: "Noluthando Zondi",
      role: "Editor-in-Chief",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 28, 2026",
    readTime: "6 min read",
    isCoverStory: true,
    isTrending: true,
    tags: ["Fashion", "Cover Story", "Women Empowerment", "Johannesburg"]
  },
  {
    id: "2",
    slug: "never-settle-redefining-power",
    title: "Never Settle: Redefining Power",
    category: "Lifestyle",
    excerpt: "There are moments that feel like cultural reset buttons. We explore what it means to reclaim personal agency, redefine success, and reject traditional benchmarks in modern South Africa.",
    content: `
      <p class="lead text-xl font-serif text-gray-800 dark:text-gray-200 mb-6 font-medium leading-relaxed">
        There are moments that feel like cultural reset buttons, days when the old rulebooks are quietly folded up and put away. In the modern era, "redefining power" has moved away from corner offices and corporate handshakes to something far more intrinsic.
      </p>
      
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        Nounouche spoke to leaders across lifestyle, tech, and wellness spaces about why the modern luxury is self-determination. Choosing when to walk away, when to scale down, and when to boldly build is the new luxury statement.
      </p>
    `,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Tshepo Mashaba",
      role: "Lifestyle Contributor",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 27, 2026",
    readTime: "4 min read",
    isTrending: true,
    tags: ["Lifestyle", "Wellness", "Self Care"]
  },
  {
    id: "3",
    slug: "interior-design-in-south-africa-why-2026-is-the-year-for-young-creatives",
    title: "Interior Design in South Africa: Why 2026 Is the Year for Young Creatives to Get Started",
    category: "Design",
    excerpt: "As South Africa continues to navigate complex socio-economic landscapes, a highly vibrant, young collective of spatial designers is reimagining spaces through an authentic African lens.",
    content: `
      <p class="lead text-xl font-serif text-gray-800 dark:text-gray-200 mb-6 font-medium leading-relaxed">
        As South Africa continues to navigate complex socio-economic landscapes, a highly vibrant, young collective of spatial designers is reimagining spaces through an authentic African lens.
      </p>
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        The home is no longer just a functional shelter; it has become an emotional gallery. We highlight the top 5 designers who are utilizing local craftsmanship, sustainable timber, and recycled textiles to craft high-prestige interiors.
      </p>
    `,
    image: "/images/interior_design.jpg",
    author: {
      name: "Lerato Khoza",
      role: "Design Editor",
      avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 26, 2026",
    readTime: "5 min read",
    tags: ["Design", "Creativity", "Sustainability", "African Art"]
  },
  {
    id: "4",
    slug: "the-real-reason-why-liezel-van-der-westhuizen-was-scared-of-hyrox",
    title: "The Real Reason Why Liezel Van Der Westhuizen Was Scared of Hyrox!",
    category: "Fitness",
    excerpt: "For two years, the iconic media personality watched the global fitness phenomenon HYROX from the sidelines. She reveals the deep physical and mental barriers she had to break.",
    content: `
      <p class="lead text-xl font-serif text-gray-800 dark:text-gray-200 mb-6 font-medium leading-relaxed">
        For two years, I watched HYROX from the sidelines. Not because I didn't want to try, but because the raw intensity of it shook me to my core.
      </p>
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        Liezel Van Der Westhuizen details her intensive preparation, the psychological fear of public failure, and how physical discipline can serve as a conduit for spiritual alignment.
      </p>
    `,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Liezel van der Westhuizen",
      role: "Guest Writer",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 25, 2026",
    readTime: "7 min read",
    tags: ["Fitness", "Mental Health", "Hyrox", "Athletics"]
  },
  {
    id: "5",
    slug: "simbine-classic-sparks-pretoria-as-speed-stars-and-statements-light-up-the-track",
    title: "Simbine Classic Sparks Pretoria as Speed, Stars and Statements Light Up the Track",
    category: "Inside Africa",
    excerpt: "There was something magical in the Pretoria air. As athletic icons gathered, the Simbine Classic proved that African sprinting is entering a golden epoch of sheer dominance.",
    content: `
      <p class="lead text-xl font-serif text-gray-800 dark:text-gray-200 mb-6 font-medium leading-relaxed">
        There was something magical in the Pretoria air. As athletic icons gathered, the Simbine Classic proved that African sprinting is entering a golden epoch of sheer dominance.
      </p>
    `,
    image: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Sipho Dlamini",
      role: "Sports Editor",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 24, 2026",
    readTime: "5 min read",
    tags: ["Sports", "Pretoria", "Sprints", "Running"]
  },
  {
    id: "6",
    slug: "from-maputo-to-the-world-clarisse-machanguanas-hall-of-fame-moment",
    title: "From Maputo to the World: Clarisse Machanguana’s Hall of Fame Moment",
    category: "Inside Africa",
    excerpt: "African basketball reached a proud milestone as Clarisse Machanguana is inducted into the Hall of Fame. We look back at her legacy on and off the hard-court.",
    content: `
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        African basketball reached a proud milestone this week as Clarisse Machanguana was inducted into the Hall of Fame, validating her lifetime commitment to basketball and social advocacy.
      </p>
    `,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Sipho Dlamini",
      role: "Sports Editor",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 23, 2026",
    readTime: "4 min read",
    tags: ["Basketball", "Mozambique", "Hall Of Fame", "Inspiration"]
  },
  {
    id: "7",
    slug: "jabu-mavusos-empire-is-not-just-streetwear",
    title: "Jabu Mavuso’s Empire is Not Just Streetwear",
    category: "Fashion",
    excerpt: "There is a quiet audacity in believing you can build a luxury fashion empire from the dusty streets of Soweto. Mavuso shares his vision of heritage and legacy.",
    content: `
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        There is a quiet audacity in believing you can build a luxury fashion empire from the streets of Soweto. Mavuso shares his blueprint for premium local craftsmanship.
      </p>
    `,
    image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Noluthando Zondi",
      role: "Editor-in-Chief",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 22, 2026",
    readTime: "6 min read",
    tags: ["Streetwear", "Fashion", "Soweto", "Entrepreneurship"]
  },
  {
    id: "8",
    slug: "anjunadeep-open-air-where-music-becomes-a-feeling",
    title: "Anjunadeep Open Air: Where Music Becomes a Feeling",
    category: "Music",
    excerpt: "Deep house and Afro-tech aren’t just genres you listen to; they are spiritual moments. Inside the immersive multi-sensory experience that took over Cape Town.",
    content: `
      <p class="mb-4 text-gray-700 dark:text-gray-300 leading-relaxed">
        Deep house and Afro-tech aren’t just genres you listen to, they represent a collective culture. We capture the energy and sounds that defined the Open Air experience.
      </p>
    `,
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
    author: {
      name: "Tshepo Mashaba",
      role: "Music & Culture Editor",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    publishDate: "March 21, 2026",
    readTime: "5 min read",
    tags: ["Deep House", "Music Festivals", "Afro Tech", "Cape Town"]
  }
];
