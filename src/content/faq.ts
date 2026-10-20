export interface FAQItem {
  id: string;
  category: "General" | "Process" | "Pricing" | "Technical";
  question: string;
  answer: string;
}

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    category: "General",
    question: "What is TheMakers and how do you work with clients?",
    answer: "TheMakers is a modern Creative + Technology Studio based in Jaipur, India. We combine strategic product design, web & mobile engineering, and brand identity systems to help startups, businesses, and creators build scalable digital identities. We offer both fixed-scope project delivery and ongoing monthly support subscriptions.",
  },
  {
    id: "faq-2",
    category: "Process",
    question: "What is the typical timeline for a web or product design project?",
    answer: "For standard marketing websites and brand identity projects, typical timelines range from 2 to 4 weeks. For custom SaaS applications or mobile apps, project timelines generally range from 6 to 10 weeks depending on feature complexity and scope.",
  },
  {
    id: "faq-3",
    category: "Technical",
    question: "Do I own 100% of the code, designs, and intellectual property?",
    answer: "Yes, absolutely. Upon milestone completion or monthly payment, all intellectual property, Figma design files, database schemas, and source code repositories are 100% owned by your company.",
  },
  {
    id: "faq-4",
    category: "Process",
    question: "Will you sign a Non-Disclosure Agreement (NDA) before starting?",
    answer: "Yes. We respect confidentiality and are happy to execute a standard mutual NDA prior to reviewing your project brief, wireframes, or business details.",
  },
  {
    id: "faq-5",
    category: "Pricing",
    question: "How does the monthly design & development support subscription work?",
    answer: "Our subscription model provides you with dedicated design and engineering capacity without the overhead of full-time hiring. You submit tasks into your private task queue (Slack/WhatsApp/Trello). We work on your active tasks sequentially, delivering iterations every 24-48 hours.",
  },
  {
    id: "faq-6",
    category: "Pricing",
    question: "Can I pause or cancel my monthly subscription anytime?",
    answer: "Yes. There are no long-term lock-in contracts. If you have a quiet month with no active tasks, you can pause your subscription and resume when you have new feature requests.",
  },
  {
    id: "faq-7",
    category: "Technical",
    question: "What technology stack do you use for web and app development?",
    answer: "We specialize in modern, high-performance technology stacks: Next.js 14, React, TypeScript, Tailwind CSS, Node.js, React Native, PostgreSQL, and Cloudflare/Vercel edge infrastructure. All web projects target 90+ Lighthouse performance scores.",
  },
  {
    id: "faq-8",
    category: "Process",
    question: "How do we communicate and track project progress?",
    answer: "We set up a private Slack or WhatsApp group channel for instant daily communication, alongside async Loom video walkthroughs and weekly milestone review calls.",
  },
  {
    id: "faq-9",
    category: "Process",
    question: "What happens if I need revisions on a design or feature?",
    answer: "We offer unlimited revisions until you are 100% satisfied with the design output or code functionality, provided the request aligns with the agreed project scope.",
  },
  {
    id: "faq-10",
    category: "Pricing",
    question: "What are your payment terms for fixed-scope custom projects?",
    answer: "Custom projects typically operate on a milestone structure: 50% upfront deposit to initiate discovery and design, and 50% upon final launch and source code transfer.",
  },
  {
    id: "faq-11",
    category: "General",
    question: "Do you offer post-launch support and maintenance warranty?",
    answer: "Yes. All fixed custom projects include a 30-day complimentary post-launch bug warranty. We also offer ongoing monthly support plans for server monitoring and security updates.",
  },
  {
    id: "faq-12",
    category: "Technical",
    question: "Can you help automate our business workflows using AI?",
    answer: "Yes. We build custom AI integrations using OpenAI, Claude, and LangChain APIs, alongside workflow automation engines (Zapier, Make, custom webhooks) to streamline ticket routing, data extraction, and content generation.",
  },
];
