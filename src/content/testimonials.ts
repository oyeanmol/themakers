export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatarInitials: string;
  isPlaceholder: boolean;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: "test-1",
    name: "Aarav Sharma",
    role: "Founder & CEO",
    company: "Nexus Labs",
    quote: "TheMakers transformed our initial SaaS concept into a sleek, functional product in under 6 weeks. Their communication and attention to detail are top tier.",
    avatarInitials: "AS",
    isPlaceholder: true,
  },
  {
    id: "test-2",
    name: "Rhea Kapoor",
    role: "Head of Product",
    company: "Verve Mobility",
    quote: "Partnering with TheMakers felt like extending our internal team with senior designers. The Figma component library they delivered was impeccable.",
    avatarInitials: "RK",
    isPlaceholder: true,
  },
  {
    id: "test-3",
    name: "Vikram Mehta",
    role: "Co-Founder",
    company: "CloudPulse",
    quote: "Fast turnaround times without compromising on visual quality. They simplified our complex data dashboard UX immensely.",
    avatarInitials: "VM",
    isPlaceholder: true,
  },
  {
    id: "test-4",
    name: "Ananya Patel",
    role: "Marketing Director",
    company: "Starlight Commerce",
    quote: "Our new landing page performance jumped to 99 on Lighthouse, and our conversion rate improved significantly within weeks of launching.",
    avatarInitials: "AP",
    isPlaceholder: true,
  },
  {
    id: "test-5",
    name: "Siddharth Verma",
    role: "CTO",
    company: "AutomateFlow",
    quote: "The AI workflow automation they implemented eliminated hours of manual ticket routing every day. Highly recommended for modern tech teams.",
    avatarInitials: "SV",
    isPlaceholder: true,
  },
  {
    id: "test-6",
    name: "Devina Roy",
    role: "Brand Strategist",
    company: "Kira Design Co",
    quote: "The brand identity system delivered by TheMakers gave us a consistent visual voice across all our digital touchpoints.",
    avatarInitials: "DR",
    isPlaceholder: true,
  },
];
