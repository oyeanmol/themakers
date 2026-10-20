export interface BlogPostItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  isPlaceholder: boolean;
  contentMd: string;
}

export const blogData: BlogPostItem[] = [
  {
    id: "slow-design-principle",
    slug: "slow-design-why-rushing-kills-creativity",
    title: "Slow Design: Why Rushing Product Execution Kills Creativity",
    excerpt: "In a world obsessed with move-fast-and-break-things, intentional design architecture prevents costly technical and visual debt down the line.",
    category: "Design Strategy",
    date: "Oct 10, 2026",
    readTime: "5 min read",
    author: "TheMakers Team",
    isPlaceholder: true,
    contentMd: `
# Slow Design: Why Rushing Product Execution Kills Creativity

The startup ecosystem frequently preaches rapid iteration at all costs. While speed to market is critical, skipping structural UX research and component design systems often leads to disjointed user experiences.

## The Cost of Design Debt
When design decisions are rushed without establishing a unified token system or component hierarchy, every new feature requires ad-hoc styling. This creates:
- Visual inconsistency across product modules.
- Slow frontend rendering performance due to duplicate CSS rules.
- High onboarding friction for new engineers.

## Embracing Intentional Architecture
Intentional design does not mean slow progress—it means laying solid foundations early so that subsequent iterations happen 10x faster.

By defining typography scales, color tokens, and layout guidelines during week one, teams build scalable digital identity systems that endure.
    `,
  },
  {
    id: "practical-ai-workflows",
    slug: "practical-ai-workflows-for-modern-startups",
    title: "Practical AI Workflows: Moving Beyond Simple Chatbot Wrappers",
    excerpt: "How forward-thinking businesses are integrating LLM API pipelines directly into their operational infrastructure.",
    category: "AI & Tech",
    date: "Sep 28, 2026",
    readTime: "6 min read",
    author: "TheMakers Engineering",
    isPlaceholder: true,
    contentMd: `
# Practical AI Workflows: Moving Beyond Simple Chatbot Wrappers

Artificial intelligence has evolved past standalone chat interfaces. Today's competitive advantage lies in integrating background LLM pipelines directly into existing business applications.

## High-Impact Use Cases
- **Structured Data Extraction**: Converting un-structured PDFs and email threads into validated JSON schemas.
- **Intelligent Ticket Triage**: Automatically analyzing incoming support queries and routing them to the correct department with suggested draft responses.
- **Dynamic Content Personalization**: Generating context-aware product summaries tailored to user segment preferences.

## Building Human-in-the-Loop Systems
The most successful AI workflows combine automated LLM output with human review interfaces to ensure accuracy and maintain brand trust.
    `,
  },
  {
    id: "nextjs-performance-guide",
    slug: "achieving-sub-second-loads-with-nextjs-14",
    title: "Achieving Sub-Second Web Performance with Next.js 14",
    excerpt: "A technical walkthrough on optimizing Server Components, font loading, AVIF images, and motion animations for 95+ Lighthouse scores.",
    category: "Engineering",
    date: "Sep 15, 2026",
    readTime: "7 min read",
    author: "TheMakers Tech",
    isPlaceholder: true,
    contentMd: `
# Achieving Sub-Second Web Performance with Next.js 14

Delivering memorable web experiences requires striking a fine balance between rich animations and fast initial page render times.

## Core Optimization Tactics
1. **Server Components First**: Render static markup on the edge and isolate client-side interactive logic to leaf components.
2. **Next Font Optimization**: Use \`next/font\` to self-host variable font files with zero layout shift (CLS < 0.05).
3. **Responsive AVIF Image Delivery**: Serve modern compressed formats dynamically based on client viewport dimensions.
4. **Hardware-Accelerated Motion**: Restrict Framer Motion animations to GPU-friendly properties like \`transform\` and \`opacity\`.
    `,
  },
];
