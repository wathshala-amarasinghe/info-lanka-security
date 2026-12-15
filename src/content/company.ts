export const company = {
  name: "Info Lanka Security & Investigation (Pvt) Ltd.",
  logo: "/images/brand/info-lanka-emblem-160.png",
  motto: ["Protecting", "your interest."] as const,
  owner: "Captain Ruwan Botheju",
  established: { date: "2024-03-23", display: "23 March 2024" },
  address: "No. 28 Sanahasa Purahala, Naiwala, Veyangoda Rd.",
  locality: "Veyangoda, Sri Lanka",
  phones: ["0761420622", "0768555606"],
  email: "info.lanka.s.i@gmail.com",
};

export const companyPurpose = {
  vision: "Provide high-quality, ethical security services at a cost that works for clients, while upholding the integrity of our work. We believe security is everyone’s responsibility, and our awareness seminars help clients and employees take an active role.",
  mission: "Create a safe environment where clients, employees and visitors can go about their day free from hostility and disruption. This commitment guides how we plan and deliver our services.",
  goal: "Provide reliable, professional and high-quality security services that consistently meet and exceed client expectations.",
};

export const serviceCapabilities = [
  {
    title: "On-site guarding",
    description: "Access control, patrols and inspections, loss prevention, emergency response, fire and life safety, and security system management and operation.",
  },
  {
    title: "Consultancy and training",
    description: "Security consultancy, professional safety and security training, and security awareness seminars for clients and their employees.",
  },
  {
    title: "Security for businesses and venues",
    description: "Guarding for hotels, retail stores, shopping malls, industrial sites, corporate premises and events.",
  },
  {
    title: "Travel and VIP security",
    description: "Travel security and VIP services, including close protection.",
  },
] as const;
