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
    slotName: "Urmika Juris Legal Platform",
    sourceType: "owner-file",
    filePath: "/media/urmika-juris.jpg",
    altText: "Urmika Juris & Associates Legal Platform",
    aspectRatio: "16/10",
    cropPosition: "top",
  },
  heroWall2: {
    slotId: "heroWall2",
    slotName: "The Pawfee House Café & Boutique",
    sourceType: "owner-file",
    filePath: "/media/pawfeehouse-showcase.jpg",
    altText: "The Pawfee House Pet-Friendly Café Platform",
    aspectRatio: "16/10",
    cropPosition: "top",
  },
  heroWall3: {
    slotId: "heroWall3",
    slotName: "anmolbuilds Creative Platform",
    sourceType: "owner-file",
    filePath: "/media/anmolbuilds.jpg",
    altText: "anmolbuilds Creative Engineering Platform",
    aspectRatio: "16/10",
    cropPosition: "top",
  },
  heroWall4: {
    slotId: "heroWall4",
    slotName: "Shakti Jewellers Luxury Showcase",
    sourceType: "owner-file",
    filePath: "/media/shakti-jewellers.jpg",
    altText: "Shakti Jewellers Heritage Jewelry Showcase",
    aspectRatio: "16/10",
    cropPosition: "center",
  },
  caseStudyUrmika: {
    slotId: "caseStudyUrmika",
    slotName: "Urmika Juris Case Study Hero",
    sourceType: "owner-file",
    filePath: "/media/urmika-juris.jpg",
    altText: "Urmika Juris & Associates Chamber Platform",
    aspectRatio: "16/10",
  },
  caseStudyPawfee: {
    slotId: "caseStudyPawfee",
    slotName: "The Pawfee House Case Study",
    sourceType: "owner-file",
    filePath: "/media/pawfeehouse-showcase.jpg",
    altText: "The Pawfee House Café & Online Booking UI",
    aspectRatio: "16/10",
  },
  caseStudyAnmolbuilds: {
    slotId: "caseStudyAnmolbuilds",
    slotName: "anmolbuilds Case Study Hero",
    sourceType: "owner-file",
    filePath: "/media/anmolbuilds.jpg",
    altText: "anmolbuilds Studio Showcase",
    aspectRatio: "16/10",
  },
  caseStudyShakti: {
    slotId: "caseStudyShakti",
    slotName: "Shakti Jewellers Case Study Hero",
    sourceType: "owner-file",
    filePath: "/media/shakti-jewellers.jpg",
    altText: "Shakti Jewellers Luxury Showcase",
    aspectRatio: "16/10",
  },
};
