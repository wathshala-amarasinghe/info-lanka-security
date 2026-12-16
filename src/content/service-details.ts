import { services } from "./home";

type ServiceId = (typeof services)[number]["id"];
type Detail = readonly [title: string, text: string];
type Setting = "offices" | "warehouses" | "apartments" | "retail" | "construction" | "residences";

type ServiceDetails = {
  searchTitle: string;
  searchDescription: string;
  headline: string;
  overviewTitle: string;
  benefits: readonly Detail[];
  preparationTitle: string;
  preparation: readonly Detail[];
  settings: readonly Setting[];
  banner?: string;
  supportingImage?: string;
};

const serviceDetails = {
  "static-guarding": {
    searchTitle: "Security Guard Services in Sri Lanka",
    searchDescription: "Request static guarding for offices, warehouses or private premises in Sri Lanka. Discuss access control, visitor checks, patrols and coverage hours.",
    headline: "A reassuring presence.",
    overviewTitle: "Protection starts at your entrance.",
    benefits: [
      ["Access control", "Manage authorised entry and exit for people and vehicles."],
      ["Visitor checks", "Agree how visitors should check in and who can approve access."],
      ["Routine patrols", "Discuss which areas need regular checks during agreed hours."],
      ["Incident reporting", "Set out what should be recorded and who should be informed."],
    ],
    preparationTitle: "Prepared for your site.",
    preparation: [
      ["Site instructions", "Set out entry rules, priority areas and duties for each shift."],
      ["Communication", "Agree who should receive routine updates and urgent reports."],
      ["Supervision", "Discuss how checks and handovers should be reviewed."],
    ],
    settings: ["offices", "warehouses", "apartments", "retail", "construction", "residences"],
    banner: "/images/subpages/guarding-banner.webp",
    supportingImage: "/images/home/team.webp",
  },
  "commercial-security": {
    searchTitle: "Commercial Security Services in Sri Lanka",
    searchDescription: "Discuss security coverage for offices, shops and warehouses across Sri Lanka, including reception, deliveries, premises checks and incident reporting.",
    headline: "Support for your working day.",
    overviewTitle: "Security that fits your premises.",
    benefits: [
      ["Entry and reception", "Plan how staff, contractors and visitors should enter the premises."],
      ["Deliveries", "Discuss access for suppliers, loading areas and delivery windows."],
      ["Premises checks", "Identify shared areas and parts of the building that need attention."],
      ["Reporting", "Agree the records and updates your facilities team needs."],
    ],
    preparationTitle: "Plan around business hours.",
    preparation: [
      ["Site activity", "Share busy periods, opening hours and planned closures."],
      ["Roles and contacts", "Identify the staff responsible for escalation and handovers."],
      ["Coverage", "Discuss entrances, shifts and areas where support is needed."],
    ],
    settings: ["offices", "warehouses", "retail", "construction"],
  },
  "residential-security": {
    searchTitle: "Residential Security Services in Sri Lanka",
    searchDescription: "Plan security for private homes and apartment complexes in Sri Lanka. Discuss visitor check-in, shared entrances, deliveries and coverage hours.",
    headline: "Support close to home.",
    overviewTitle: "A plan for residents and visitors.",
    benefits: [
      ["Entry arrangements", "Discuss ways to manage resident access and shared entrances."],
      ["Visitors and deliveries", "Agree a check-in approach that respects residents’ privacy."],
      ["Shared spaces", "Identify common areas that need a visible presence."],
      ["Reporting", "Decide how concerns should reach the property contact."],
    ],
    preparationTitle: "Fit the routines of your property.",
    preparation: [
      ["Property rules", "Share existing guest, parking and delivery rules."],
      ["Resident communication", "Identify who should receive updates and when."],
      ["Service hours", "Discuss where and when assistance would be most useful."],
    ],
    settings: ["apartments", "residences"],
  },
  investigation: {
    searchTitle: "Investigation Services in Sri Lanka",
    searchDescription: "Discuss a business or personal investigation in Sri Lanka with Info Lanka. Agree on the scope, how to share information and how findings will be reported.",
    headline: "Clarity starts with the facts.",
    overviewTitle: "Define the question before work begins.",
    benefits: [
      ["Initial discussion", "Explain the issue broadly and identify what you need to clarify."],
      ["Scope", "Agree what the enquiry covers and who has authority to request it."],
      ["Information review", "Discuss relevant records you are authorised to share."],
      ["Findings", "Agree how the team should document and communicate any findings."],
    ],
    preparationTitle: "Start with a clear, discreet brief.",
    preparation: [
      ["Timeline", "Summarise relevant dates and known events."],
      ["Authorised materials", "Identify material that can be shared through an agreed channel."],
      ["Communication", "Set a preferred contact method for follow-up."],
    ],
    settings: ["offices", "retail"],
  },
  "security-consultancy": {
    searchTitle: "Security Consultancy in Sri Lanka",
    searchDescription: "Request a security site review in Sri Lanka. Discuss access procedures, risk priorities and recommendations suited to your premises and resources.",
    headline: "Plan protection with purpose.",
    overviewTitle: "Start with how your site actually works.",
    benefits: [
      ["Site review", "Describe the layout, routine activities and people who use the premises."],
      ["Risk priorities", "Identify the concerns you want the review to address first."],
      ["Procedures", "Discuss how existing visitor, reporting and escalation processes operate."],
      ["Recommendations", "Request practical options aligned with your site and resources."],
    ],
    preparationTitle: "Bring your priorities into focus.",
    preparation: [
      ["Current arrangements", "Outline the measures and policies already in place."],
      ["Constraints", "Share operational limits, timelines and relevant requirements."],
      ["Next steps", "Agree what a useful recommendation or report should cover."],
    ],
    settings: ["offices", "warehouses", "apartments", "retail"],
  },
  "special-assignments": {
    searchTitle: "Special Assignment Security in Sri Lanka",
    searchDescription: "Discuss security support for a venue or special assignment in Sri Lanka. Share the location, schedule and access needs to request a quotation.",
    headline: "Support for a specific brief.",
    overviewTitle: "Start with the needs of the assignment.",
    benefits: [
      ["Assignment scope", "Share the reason for the request and the outcome you need."],
      ["People and access", "Discuss attendance, access requirements and site contacts."],
      ["Timing", "Identify key dates, operating windows and dependencies."],
      ["Coordination", "Agree responsibilities and how updates should be shared."],
    ],
    preparationTitle: "Set expectations early.",
    preparation: [
      ["Location", "Share the venue type and any site rules."],
      ["Schedule", "Outline the assignment timetable and changeover points."],
      ["Point of contact", "Identify who can answer questions and approve changes."],
    ],
    settings: ["offices", "retail", "construction"],
  },
} satisfies Record<ServiceId, ServiceDetails>;

export const surroundings: Record<Setting, string> = {
  offices: "Offices",
  warehouses: "Warehouses",
  apartments: "Apartments",
  retail: "Retail",
  construction: "Construction sites",
  residences: "Private residences",
};

export function getService(slug: string) {
  const service = services.find(({ id }) => id === slug);
  if (!service) return undefined;
  const details: ServiceDetails = serviceDetails[service.id];
  return { ...service, ...details };
}
