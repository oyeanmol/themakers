export interface MediaSlot {
  slotId: string;
  slotName: string;
  sourceType: "owner-file" | "generated-visual";
  filePath?: string;
  altText: string;
  aspectRatio: string;
  cropPosition?: string;
}

export const mediaManifest: Record<string, MediaSlot> = {
  heroWall1: {
    slotId: "heroWall1",
    slotName: "Hero Visual Wall Item 1",
    sourceType: "owner-file",
    filePath: "/media/owner-hero-concept.png",
    altText: "TheMakers Hero Visual Identity Concept",
    aspectRatio: "16/9",
    cropPosition: "center",
  },
  heroWall2: {
    slotId: "heroWall2",
    slotName: "Hero Visual Wall Item 2",
    sourceType: "owner-file",
    filePath: "/media/owner-anek-saree.jpg",
    altText: "Anek Saree Timeless Weaves E-commerce UI",
    aspectRatio: "16/9",
    cropPosition: "top",
  },
  heroWall3: {
    slotId: "heroWall3",
    slotName: "Hero Visual Wall Item 3",
    sourceType: "owner-file",
    filePath: "/media/owner-zaeh-jewellery.png",
    altText: "Zaeh Luxury Jewellery Collection Showcase",
    aspectRatio: "16/9",
    cropPosition: "center",
  },
  heroWall4: {
    slotId: "heroWall4",
    slotName: "Hero Visual Wall Item 4",
    sourceType: "owner-file",
    filePath: "/media/owner-urbane-clothing.png",
    altText: "Urbané Clothing E-Commerce Web Design",
    aspectRatio: "16/9",
    cropPosition: "top",
  },
  caseStudyNova: {
    slotId: "caseStudyNova",
    slotName: "Nova Retail Case Study Hero",
    sourceType: "owner-file",
    filePath: "/media/owner-urbane-clothing.png",
    altText: "Nova E-Commerce Storefront Desktop Showcase",
    aspectRatio: "16/10",
  },
  caseStudyFitSprint: {
    slotId: "caseStudyFitSprint",
    slotName: "FitSprint Case Study Hero",
    sourceType: "owner-file",
    filePath: "/media/owner-hero-concept.png",
    altText: "FitSprint Dark Mode Mobile UI Concept",
    aspectRatio: "16/10",
  },
  caseStudyLedgerLite: {
    slotId: "caseStudyLedgerLite",
    slotName: "LedgerLite SaaS Case Study Hero",
    sourceType: "owner-file",
    filePath: "/media/owner-zaeh-jewellery.png",
    altText: "LedgerLite Dashboard Showcase",
    aspectRatio: "16/10",
  },
  caseStudyFlowdesk: {
    slotId: "caseStudyFlowdesk",
    slotName: "Flowdesk AI Automation Case Study",
    sourceType: "generated-visual",
    altText: "Flowdesk LLM Pipeline Diagram",
    aspectRatio: "16/10",
  },
  caseStudyKalaStudio: {
    slotId: "caseStudyKalaStudio",
    slotName: "Kala Studio Brand Identity Case Study",
    sourceType: "owner-file",
    filePath: "/media/owner-anek-saree.jpg",
    altText: "Kala Studio Brand Identity Design Sheet",
    aspectRatio: "16/10",
  },
};
