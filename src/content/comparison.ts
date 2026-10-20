export interface ComparisonRow {
  feature: string;
  theMakers: string;
  freelancer: string;
  traditionalAgency: string;
  inHouseHire: string;
}

export const comparisonData: ComparisonRow[] = [
  {
    feature: "Senior Expertise",
    theMakers: "Senior design & tech leads only",
    freelancer: "Variable (single skill set)",
    traditionalAgency: "Often passed to junior staff",
    inHouseHire: "Depends on hiring budget",
  },
  {
    feature: "Speed & Turnaround",
    theMakers: "Fast 24-48h task delivery",
    freelancer: "Dependent on single capacity",
    traditionalAgency: "Slow (heavy account management)",
    inHouseHire: "Moderate (internal bottlenecks)",
  },
  {
    feature: "Pricing Transparency",
    theMakers: "Fixed project or flat monthly fee",
    freelancer: "Hourly billing or scope creep",
    traditionalAgency: "High retainer & hidden overheads",
    inHouseHire: "Salary + benefits + taxes",
  },
  {
    feature: "Scope Flexibility",
    theMakers: "Pause, cancel or change tasks anytime",
    freelancer: "Re-negotiation per change",
    traditionalAgency: "Strict change-order fees",
    inHouseHire: "Fixed role responsibilities",
  },
  {
    feature: "Code & Design Quality",
    theMakers: "90+ Lighthouse targets & clean Figma tokens",
    freelancer: "Variable quality standards",
    traditionalAgency: "Good, but slow iteration loops",
    inHouseHire: "High, but limited to 1 person's stack",
  },
  {
    feature: "Direct Communication",
    theMakers: "Direct Slack / WhatsApp channel",
    freelancer: "Direct email / call",
    traditionalAgency: "Filter through account managers",
    inHouseHire: "Direct internal access",
  },
];
