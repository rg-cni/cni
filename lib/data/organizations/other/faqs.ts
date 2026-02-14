import type { OrgFaq } from "@/lib/types";

export const otherOrgFaqs: OrgFaq[] = [
  // ── MoICS FAQs ──
  {
    id: 101,
    organizationId: 101,
    question: "How do I register a new business with MoICS?",
    answer:
      "Business registration is now done online through the Business Registration Portal at businessregistration.gov.np. You'll need to create an account, fill out the application form, upload required documents (citizenship, PAN, company constitution), and pay the registration fee online. The process typically takes 3 working days.",
  },
  {
    id: 102,
    organizationId: 101,
    question: "What incentives are available for export-oriented industries?",
    answer:
      "Export-oriented industries can benefit from various incentives including income tax holidays, duty-free import of raw materials, export subsidies (2-4% of FOB value), priority access to industrial plots, and simplified export procedures. Contact the Export Promotion Department for detailed information.",
  },
  {
    id: 103,
    organizationId: 101,
    question: "How can I get an export license?",
    answer:
      "Export licenses can be obtained through the Trade Portal. Requirements include valid business registration, PAN certificate, proof of production capacity or supply agreement, and sector-specific certifications where applicable. Most licenses are issued within 7 working days.",
  },
  {
    id: 104,
    organizationId: 101,
    question: "What is the procedure for importing machinery?",
    answer:
      "Importing machinery requires an import license, HS code classification, compliance with Nepal Standards, and customs clearance. Industrial machinery often qualifies for reduced customs duty. Consult with the Import Management Department or a customs broker for specific requirements based on machinery type.",
  },

  // ── Nepal Rastra Bank FAQs ──
  {
    id: 105,
    organizationId: 102,
    question: "How does NRB regulate interest rates in Nepal?",
    answer:
      "NRB uses the interest rate corridor system to influence market interest rates. The central bank sets the bank rate (upper bound) and deposit collection rate (lower bound), within which commercial banks set their own rates. NRB also issues directives on maximum spread between deposit and lending rates to ensure fair pricing.",
  },
  {
    id: 106,
    organizationId: 102,
    question: "What should I do if I suspect banking fraud?",
    answer:
      "Report suspected banking fraud immediately to both your bank and Nepal Rastra Bank. You can file a complaint online at NRB's website, email to complaint@nrb.org.np, or visit the Banking Offence Department in person. Maintain all evidence including transaction records, messages, and account statements.",
  },
  {
    id: 107,
    organizationId: 102,
    question: "How can I exchange foreign currency in Nepal?",
    answer:
      "Foreign currency exchange can be done through authorized money changers, commercial banks, or hotels (for guests). You'll need valid identification (passport for foreign nationals). Exchange rates are market-determined within NRB guidelines. Keep exchange receipts as proof for re-conversion when leaving Nepal.",
  },
  {
    id: 108,
    organizationId: 102,
    question: "What is NRB's role in financial inclusion?",
    answer:
      "NRB promotes financial inclusion through policies requiring banks to open branches in underserved areas, supporting microfinance institutions, promoting digital financial services, mandating deprived sector lending, and running financial literacy programs. The goal is to ensure all Nepalis have access to formal financial services.",
  },

  // ── Investment Board Nepal FAQs ──
  {
    id: 109,
    organizationId: 103,
    question: "What types of projects does IBN handle?",
    answer:
      "IBN facilitates large-scale investments (typically $10 million+) in infrastructure, energy, tourism, manufacturing, and ICT sectors. Projects under IBN's mandate include hydropower plants, airports, highways, special economic zones, and large tourism complexes. Smaller projects are handled by relevant ministries and departments.",
  },
  {
    id: 110,
    organizationId: 103,
    question: "How does IBN support foreign investors?",
    answer:
      "IBN provides a single-window service for foreign investors including project facilitation, regulatory approvals coordination, land acquisition support, and dispute resolution. We assign dedicated relationship managers to each project and help navigate Nepal's investment procedures. IBN also advocates for investment-friendly policies.",
  },
  {
    id: 111,
    organizationId: 103,
    question: "What is the Investment Summit and how can I participate?",
    answer:
      "The Nepal Investment Summit is an annual event bringing together international investors, government officials, and project developers. Participants can explore investment opportunities, attend presentations, visit project sites, and conduct B2B meetings. Registration opens 2-3 months before the event on our website.",
  },

  // Add FAQs for ADB (id: 104) and World Bank (id: 105)
];
