import type {
  HeroSlide,
  Message,
  Mission,
  NewsNoticeItem,
  Organization,
  NewsItem,
  Faq,
  Stat,
  TeamMember,
  Notice,
  PhotoAlbum,
  Video,
  Photo,
  Staff,
  OrgNews,
  OrgNotice,
  OrgFaq,
  JourneyMilestone,
} from "./types";

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Empowering Industries Across Koshi Province",
    subtitle:
      "Building a competitive, innovation-driven industrial ecosystem for sustainable growth",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
  },
  {
    id: 2,
    title: "Driving Economic Transformation",
    subtitle:
      "Connecting businesses, fostering collaboration, and creating opportunities",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80",
  },
  {
    id: 3,
    title: "Innovation & Sustainable Development",
    subtitle:
      "Pioneering industrial excellence through technology and sustainable practices",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80",
  },
];

export const messages: Message[] = [
  {
    id: 1,
    title: "Message from the President",
    content:
      "As the President of CNI Koshi Province, I am honored to lead an organization dedicated to fostering industrial growth and economic prosperity in our region. Our commitment to innovation, sustainability, and collaboration continues to drive meaningful change across all sectors. Together with our members and partners, we are building a future where every industry thrives and contributes to the overall development of Koshi Province. I invite all stakeholders to join us in this transformative journey toward shared prosperity and lasting industrial excellence.",
    staff_name: "Ram Prasad Sharma",
    designation: "President, CNI Koshi Province",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
    date: "February 2025",
    tenure: "2023 – Present",
  },
  {
    id: 2,
    title: "Message from the Vice President",
    content:
      "At CNI Koshi Province, we firmly believe that inclusive growth is the cornerstone of a resilient economy. As Vice President, my focus has been on amplifying the voices of women entrepreneurs and emerging businesses that often remain underrepresented in policy corridors. The industrial landscape of Koshi Province holds immense untapped potential, and I am committed to ensuring that every member, regardless of sector or scale, has access to the networks, advocacy, and opportunities they deserve.",
    staff_name: "Sunita Rai",
    designation: "Vice President, CNI Koshi Province",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
    date: "February 2025",
    tenure: "2023 – Present",
  },
  {
    id: 3,
    title: "Message from the General Secretary",
    content:
      "Coordination and communication are at the heart of any thriving industrial association. As General Secretary, I work tirelessly to bridge the gap between our member industries and the government bodies that shape the policies affecting them. The past year has seen significant strides in our advocacy for infrastructure investment, streamlined export procedures, and digital governance reforms. We remain steadfast in our mission to make Koshi Province a hub for competitive and sustainable industrial activity.",
    staff_name: "Bikram Thapa",
    designation: "General Secretary, CNI Koshi Province",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
    date: "January 2025",
    tenure: "2023 – Present",
  },
  {
    id: 4,
    title: "Message from the Treasurer",
    content:
      "Financial integrity and strategic resource allocation are not just principles — they are the foundation on which trust is built. As Treasurer, I am committed to ensuring that every rupee contributed by our member industries is channelled toward programs and initiatives that deliver measurable impact. Transparent reporting, prudent fiscal management, and investment in long-term capacity building are my guiding priorities as we continue to grow CNI Koshi Province into an even stronger force for regional development.",
    staff_name: "Anita Karki",
    designation: "Treasurer, CNI Koshi Province",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
    date: "January 2025",
    tenure: "2023 – Present",
  },
];

export const missions: Mission[] = [
  {
    id: 1,
    icon: "target",
    title: "ADVOCACY",
    description:
      "Championing policies that create a favorable business environment and drive industrial competitiveness across the province.",
  },
  {
    id: 2,
    icon: "users",
    title: "COLLABORATION",
    description:
      "Fostering partnerships between industries, government, and academia to accelerate innovation and sustainable growth.",
  },
  {
    id: 3,
    icon: "trending-up",
    title: "INNOVATION",
    description:
      "Promoting technology adoption and research-driven solutions to enhance productivity and global competitiveness.",
  },
];

export const notices: Notice[] = [
  {
    id: 1,
    title: "Annual General Meeting scheduled for March 15, 2025",
    date: "February 28, 2025",
    isNew: true,
  },
  {
    id: 2,
    title: "Call for nominations: Executive Committee Members 2025-2027",
    date: "February 20, 2025",
    isNew: true,
  },
  {
    id: 3,
    title: "Industrial Exhibition & Trade Fair – Registration Now Open",
    date: "February 15, 2025",
    isNew: false,
  },
  {
    id: 4,
    title: "Workshop on Export Promotion Strategies for SMEs",
    date: "February 10, 2025",
    isNew: false,
  },
  {
    id: 5,
    title: "New membership benefits and discount programs announced",
    date: "February 5, 2025",
    isNew: false,
  },
];

// export const sisterOrganizations: Organization[] = [
//   { id: 1, name: "Nepal Chamber of Commerce", logo: "🏛️", color: "#1a3a5c" },
//   { id: 2, name: "FNCCI", logo: "🏭", color: "#2a5a8c" },
//   { id: 3, name: "Nepal Bankers Association", logo: "🏦", color: "#c8a85c" },
//   { id: 4, name: "Hotel Association Nepal", logo: "🏨", color: "#1a3a5c" },
//   { id: 5, name: "Garment Association", logo: "👔", color: "#2a5a8c" },
//   { id: 6, name: "IT Association Nepal", logo: "💻", color: "#c8a85c" },
//   { id: 7, name: "Construction Association", logo: "🏗️", color: "#1a3a5c" },
//   { id: 8, name: "Tea & Coffee Association", logo: "🍵", color: "#2a5a8c" },
//   { id: 9, name: "Handicraft Association", logo: "🎨", color: "#c8a85c" },
//   { id: 10, name: "Tourism Board Nepal", logo: "✈️", color: "#1a3a5c" },
// ];

export const news: NewsItem[] = [
  {
    id: "1",
    title: "CNI Koshi Province Hosts Regional Industrial Summit 2025",
    summary:
      "Over 500 industry leaders gathered for the annual summit focusing on sustainable industrial development and cross-border trade opportunities in Koshi Province.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 25, 2025",
    category: "Events",
  },
  {
    id: "2",
    title: "New Industrial Corridor Proposed Along Eastern Highway",
    summary:
      "A transformative industrial corridor spanning 120km is being proposed to boost manufacturing capabilities and create thousands of employment opportunities.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    date: "February 18, 2025",
    category: "Development",
  },
  {
    id: "3",
    title: "Digital Transformation Workshop for SMEs Successfully Concluded",
    summary:
      "The three-day workshop equipped over 200 small and medium enterprises with essential digital tools and strategies for business growth.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    date: "February 12, 2025",
    category: "Workshop",
  },
];

export const faqs: Faq[] = [
  {
    id: 1,
    question: "What is CNI Koshi Province and what does it do?",
    answer:
      "CNI Koshi Province is the provincial chapter of the Confederation of Nepalese Industries (CNI). We work to promote industrial growth, advocate for favorable business policies, and foster collaboration among industries within Koshi Province.",
  },
  {
    id: 2,
    question: "How can I become a member of CNI Koshi Province?",
    answer:
      "Membership is open to all registered industries and businesses operating within Koshi Province. You can apply online through our website or visit our office with your business registration documents. Our team will guide you through the process.",
  },
  {
    id: 3,
    question: "What are the benefits of CNI membership?",
    answer:
      "Members enjoy networking opportunities, policy advocacy, business matchmaking services, access to training programs, participation in trade fairs, and representation in government consultations affecting the industrial sector.",
  },
  {
    id: 4,
    question: "Does CNI Koshi Province offer support for startups?",
    answer:
      "Yes, we have dedicated programs for startups including mentorship, incubation support, funding connections, and access to our extensive network of established industries and investors.",
  },
  {
    id: 5,
    question: "How can I participate in CNI events and programs?",
    answer:
      "You can stay updated about our events through our website, social media channels, or by subscribing to our newsletter. Both members and non-members can participate in most of our events and workshops.",
  },
];

export const staff: Staff[] = [
  {
    id: 1,
    name: "Ghanashyam Ojha",
    designation: "Director General",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    email: "dg@cni.org.np",
    phone: "5111122",
    address: "Thapathali",
    order: 1,
  },
  {
    id: 2,
    name: "Megh Nath Neupane",
    designation: "Sr. Advisor",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    email: "megh.neupane@cni.org.np",
    phone: "5111123",
    address: "Biratnagar",
    order: 2,
  },
  {
    id: 3,
    name: "Rajeev Majgaiyan",
    designation: "Sr. Director",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    email: "Rajeev@cni.org.np",
    phone: "5111124",
    address: "Biratnagar",
    order: 3,
  },
  {
    id: 4,
    name: "Prayasha K.C.",
    designation: "Director",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    email: "prayasha@cni.org.np",
    phone: "5111125",
    address: "Biratnagar",
    order: 4,
  },
  {
    id: 5,
    name: "Bishnu Prasad Adhikari",
    designation: "Director",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    email: "bishnu.adhikari@cni.org.np",
    phone: "5111122",
    address: "Thapathali",
    order: 5,
  },
  {
    id: 6,
    name: "Niraj Pradhan",
    designation: "Manager",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    email: "niraj@cni.org.np",
    phone: "5111126",
    address: "Biratnagar",
    order: 6,
  },
  {
    id: 7,
    name: "Madhav Bista",
    designation: "Senior Officer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    email: "madhav@cni.org.np",
    phone: "5111127",
    address: "Biratnagar",
    order: 7,
  },
  {
    id: 8,
    name: "Anjali Shrestha",
    designation: "Communications Officer",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    email: "anjali@cni.org.np",
    phone: "5111128",
    address: "Biratnagar",
    order: 8,
  },
];

export const stats: Stat[] = [
  { label: "Member Industries", value: "500+", icon: "building" },
  { label: "Years of Service", value: "15+", icon: "calendar" },
  { label: "Events Organized", value: "200+", icon: "award" },
  { label: "Districts Covered", value: "14", icon: "map-pin" },
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Ram Prasad Sharma",
    designation: "President",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "Leading CNI Koshi Province with a vision to transform the industrial landscape of the region.",
  },
  {
    id: 2,
    name: "Sunita Rai",
    designation: "Vice President",
    image:
      "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    bio: "Championing women entrepreneurship and sustainable business practices across the province.",
  },
  {
    id: 3,
    name: "Bikram Thapa",
    designation: "General Secretary",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Coordinating inter-industry collaborations and government liaisons for policy reforms.",
  },
  {
    id: 4,
    name: "Anita Karki",
    designation: "Treasurer",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Ensuring financial transparency and strategic allocation of resources for maximum impact.",
  },
  {
    id: 5,
    name: "Deepak Mishra",
    designation: "Executive Member",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    bio: "Driving digital transformation initiatives across member industries.",
  },
  {
    id: 6,
    name: "Puja Shrestha",
    designation: "Executive Member",
    image:
      "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&q=80",
    bio: "Specializing in export promotion and international trade facilitation for SMEs.",
  },
];

export const aboutStats = [
  { label: "Member Industries", value: "500+" },
  { label: "Years of Service", value: "15+" },
  { label: "Events Organized", value: "200+" },
  { label: "Districts Covered", value: "14" },
  { label: "Policy Reforms Advocated", value: "40+" },
  { label: "Training Programs", value: "120+" },
];

export const newsNotices: NewsNoticeItem[] = [
  // ── News items ──
  {
    id: "1",
    title: "CNI Koshi Province Hosts Regional Industrial Summit 2025",
    summary:
      "Over 500 industry leaders gathered for the annual summit focusing on sustainable industrial development and cross-border trade opportunities in Koshi Province.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 25, 2025",
    category: "News",
    slug: "regional-industrial-summit-2025",
  },
  {
    id: "2",
    title: "New Industrial Corridor Proposed Along Eastern Highway",
    summary:
      "A transformative industrial corridor spanning 120km is being proposed to boost manufacturing capabilities and create thousands of employment opportunities.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    date: "February 18, 2025",
    category: "News",
    slug: "new-industrial-corridor-eastern-highway",
  },
  {
    id: "3",
    title: "Digital Transformation Workshop for SMEs Successfully Concluded",
    summary:
      "The three-day workshop equipped over 200 small and medium enterprises with essential digital tools and strategies for business growth.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    date: "February 12, 2025",
    category: "News",
    slug: "digital-transformation-workshop-smes",
  },

  // ── Notice items ──
  {
    id: "4",
    title: "Annual General Meeting scheduled for March 15, 2025",
    summary:
      "All members are cordially invited to attend the Annual General Meeting. Agenda includes financial reports, committee elections, and strategic planning for 2025-26.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    date: "February 28, 2025",
    category: "Notice",
    isNew: true,
    slug: "annual-general-meeting-2025",
  },
  {
    id: "5",
    title: "Call for nominations: Executive Committee Members 2025-2027",
    summary:
      "Nominations are now open for the upcoming Executive Committee elections. Interested members can submit their applications by March 10, 2025.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    date: "February 20, 2025",
    category: "Notice",
    isNew: true,
    slug: "executive-committee-nominations",
  },
  {
    id: "6",
    title: "Industrial Exhibition & Trade Fair — Registration Now Open",
    summary:
      "The annual Industrial Exhibition will be held from April 5-8, 2025. Early bird registration available until March 5th with special discount rates.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    date: "February 15, 2025",
    category: "Notice",
    slug: "industrial-exhibition-trade-fair-2025",
  },

  // ── Announcement items ──
  {
    id: "7",
    title: "New Membership Benefits Package Launched",
    summary:
      "CNI Koshi Province is pleased to announce an enhanced membership benefits package including priority access to government tenders, free legal consultations, and subsidized training programs.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    date: "February 10, 2025",
    category: "Announcement",
    isNew: true,
    slug: "new-membership-benefits-2025",
  },
  {
    id: "8",
    title: "Partnership Announcement: CNI & Nepal Rastra Bank",
    summary:
      "CNI Koshi Province has signed an MoU with Nepal Rastra Bank to facilitate easier access to credit facilities for member industries, especially SMEs and startups.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    date: "February 5, 2025",
    category: "Announcement",
    slug: "partnership-nrb-credit-facility",
  },
  {
    id: "9",
    title: "Office Relocation Notice: New CNI Koshi Headquarters",
    summary:
      "Our new office at Koshi Trade Center, Biratnagar will be operational from March 1, 2025. The facility features modern meeting halls, co-working spaces, and member lounges.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    date: "January 28, 2025",
    category: "Announcement",
    slug: "office-relocation-new-headquarters",
  },
];

export const sisterOrganizations: Organization[] = [
  {
    id: 1,
    name: "Federation of Nepalese Chambers of Commerce and Industry",
    logo: "🏭",
    color: "#1a3a5c",
    slug: "fncci",
    description:
      "The apex body of the private sector in Nepal, representing over 200,000 businesses across all seven provinces.",
    established: "1965",
    category: "Chamber of Commerce",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    fullDescription:
      "The Federation of Nepalese Chambers of Commerce and Industry (FNCCI) is the apex private sector organization of Nepal. Established in 1965, FNCCI represents the interests of the Nepalese private sector at national and international levels. With a membership base of over 200,000 businesses spanning manufacturing, trade, services, and other sectors, FNCCI plays a pivotal role in shaping Nepal's economic policies and fostering a conducive business environment.",
    mission:
      "To promote and protect the interests of trade, industry, commerce, and services, and to create an enabling environment for the private sector to thrive.",
    vision:
      "To be the leading voice of Nepal's private sector, driving sustainable economic growth and prosperity for all.",
    values: [
      "Integrity and Transparency",
      "Advocacy and Representation",
      "Innovation and Excellence",
      "Collaboration and Partnership",
    ],
    address: "Teku, Kathmandu, Nepal",
    phone: "+977-1-5262061",
    email: "fncci@fncci.org",
    website: "https://www.fncci.org",
    teamMembers: [
      {
        id: 1,
        name: "Chandra Prasad Dhakal",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
        email: "president@fncci.org",
      },
      {
        id: 2,
        name: "Shekhar Golchha",
        designation: "Senior Vice President",
        image:
          "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
        email: "svp@fncci.org",
      },
      {
        id: 3,
        name: "Anjan Shrestha",
        designation: "Vice President",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
        email: "vp@fncci.org",
      },
    ],
  },
  {
    id: 2,
    name: "Nepal Chamber of Commerce",
    logo: "🏛️",
    color: "#2a5a8c",
    slug: "nepal-chamber-of-commerce",
    description:
      "Leading chamber promoting trade, commerce, and industry development through policy advocacy and business networking.",
    established: "1952",
    category: "Chamber of Commerce",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    fullDescription:
      "Established in 1952, the Nepal Chamber of Commerce is one of Nepal's oldest and most respected business organizations. It serves as a vital link between the business community and the government, advocating for policies that promote trade, investment, and economic development. The Chamber provides a platform for networking, business matchmaking, and capacity building for its diverse membership base.",
    mission:
      "To promote the interests of commerce and industry in Nepal and facilitate sustainable business growth through advocacy, networking, and capacity development.",
    vision:
      "A vibrant and competitive Nepalese business community that contributes significantly to national economic development.",
    values: [
      "Business Excellence",
      "Ethical Practices",
      "Innovation and Growth",
      "Stakeholder Engagement",
    ],
    address: "Kantipath, Kathmandu, Nepal",
    phone: "+977-1-4230947",
    email: "info@nepalchamber.org",
    website: "https://www.nepalchamber.org",
    teamMembers: [
      {
        id: 1,
        name: "Rajendra Malla",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
        email: "president@nepalchamber.org",
      },
      {
        id: 2,
        name: "Kamalesh Kumar Agrawal",
        designation: "Vice President",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
        email: "vp@nepalchamber.org",
      },
    ],
  },
  {
    id: 3,
    name: "Nepal Bankers Association",
    logo: "🏦",
    color: "#c8a85c",
    slug: "nepal-bankers-association",
    description:
      "Association of commercial banks working to strengthen the banking sector and promote financial literacy nationwide.",
    established: "1974",
    category: "Financial Sector",
    image:
      "https://images.unsplash.com/photo-1541354329998-14f9df1f587c?w=800&q=80",
    fullDescription:
      "The Nepal Bankers' Association (NBA) was established in 1974 as a professional organization representing commercial banks in Nepal. NBA plays a crucial role in policy advocacy, professional development, and promoting best practices in the banking sector. It works closely with Nepal Rastra Bank and the government to strengthen the financial system and expand access to banking services across the country.",
    mission:
      "To promote and protect the interests of member banks, enhance banking professionalism, and contribute to the development of a sound and stable financial system in Nepal.",
    vision:
      "A robust and inclusive banking sector that drives economic growth and financial inclusion in Nepal.",
    values: [
      "Financial Stability",
      "Professional Excellence",
      "Innovation in Banking",
      "Customer-Centric Approach",
    ],
    address: "Bijuli Bazar, Kathmandu, Nepal",
    phone: "+977-1-4226567",
    email: "info@nba.org.np",
    website: "https://www.nba.org.np",
    teamMembers: [
      {
        id: 1,
        name: "Bhuvan Kumar Dahal",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
        email: "president@nba.org.np",
      },
    ],
  },
  {
    id: 4,
    name: "Hotel Association Nepal",
    logo: "🏨",
    color: "#1a3a5c",
    slug: "hotel-association-nepal",
    description:
      "Representing Nepal's hospitality industry, promoting tourism infrastructure and service excellence standards.",
    established: "1968",
    category: "Tourism & Hospitality",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    fullDescription:
      "Hotel Association Nepal (HAN) is the umbrella organization of the hotel industry in Nepal, established in 1968. HAN works to promote and develop Nepal's hospitality sector, maintain quality standards, and represent the industry's interests in policy discussions. It plays a vital role in positioning Nepal as a premier tourism destination.",
    mission:
      "To promote and develop the hospitality industry in Nepal through advocacy, quality standards, and capacity building.",
    vision:
      "World-class hospitality services that make Nepal a preferred tourism destination.",
    values: [
      "Service Excellence",
      "Sustainable Tourism",
      "Professional Standards",
      "Industry Collaboration",
    ],
    address: "Nagpokhari, Kathmandu, Nepal",
    phone: "+977-1-4437912",
    email: "info@han.org.np",
    website: "https://www.han.org.np",
    teamMembers: [
      {
        id: 1,
        name: "Shreejana Rana",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
        email: "president@han.org.np",
      },
    ],
  },
  {
    id: 5,
    name: "Garment Association Nepal",
    logo: "👔",
    color: "#2a5a8c",
    slug: "garment-association-nepal",
    description:
      "Leading association of garment manufacturers and exporters, advocating for textile industry growth and export expansion.",
    established: "1984",
    category: "Manufacturing",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
    fullDescription:
      "Garment Association Nepal (GAN) represents the interests of Nepal's garment manufacturing and export sector. Since its establishment in 1984, GAN has been instrumental in promoting Nepal's textile industry, facilitating market access, and supporting manufacturers in meeting international quality standards.",
    mission:
      "To promote and develop Nepal's garment industry through advocacy, capacity building, and market expansion.",
    vision:
      "Positioning Nepal as a competitive player in the global garment industry.",
    values: [
      "Quality Excellence",
      "Export Competitiveness",
      "Sustainable Manufacturing",
      "Industry Unity",
    ],
    address: "Tripureshwor, Kathmandu, Nepal",
    phone: "+977-1-4268063",
    email: "info@gan.org.np",
    teamMembers: [
      {
        id: 1,
        name: "Chandi Prasad Aryal",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
        email: "president@gan.org.np",
      },
    ],
  },
  {
    id: 6,
    name: "Computer Association of Nepal",
    logo: "💻",
    color: "#c8a85c",
    slug: "computer-association-nepal",
    description:
      "Nepal's premier ICT industry association driving digital transformation and technology innovation initiatives.",
    established: "1992",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80",
    fullDescription:
      "Computer Association of Nepal (CAN) is the leading ICT industry body in Nepal, established in 1992. CAN advocates for policies that promote digital transformation, supports IT entrepreneurs, and works to position Nepal as a technology hub in South Asia. It plays a key role in bridging the digital divide and promoting tech-driven innovation.",
    mission:
      "To promote the growth and development of Nepal's ICT sector through advocacy, capacity building, and international collaboration.",
    vision:
      "A digitally empowered Nepal with a globally competitive IT industry.",
    values: [
      "Innovation",
      "Digital Inclusion",
      "Industry Standards",
      "Knowledge Sharing",
    ],
    address: "Kalimati, Kathmandu, Nepal",
    phone: "+977-1-4278082",
    email: "info@can.org.np",
    website: "https://www.can.org.np",
    teamMembers: [
      {
        id: 1,
        name: "Subash Poudel",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
        email: "president@can.org.np",
      },
    ],
  },
  {
    id: 7,
    name: "Federation of Contractors Association of Nepal",
    logo: "🏗️",
    color: "#1a3a5c",
    slug: "fcan",
    description:
      "Representing construction contractors nationwide, ensuring quality standards and timely project delivery.",
    established: "1978",
    category: "Construction",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    fullDescription:
      "The Federation of Contractors' Associations of Nepal (FCAN) is the apex body representing construction contractors across Nepal. Established in 1978, FCAN advocates for the interests of contractors, promotes quality construction practices, and works with the government to improve infrastructure development policies.",
    mission:
      "To represent and protect the interests of construction contractors and promote quality infrastructure development in Nepal.",
    vision:
      "World-class infrastructure built by competent and ethical Nepalese contractors.",
    values: [
      "Quality Construction",
      "Professional Ethics",
      "Timely Delivery",
      "Sustainable Practices",
    ],
    address: "Pulchowk, Lalitpur, Nepal",
    phone: "+977-1-5520601",
    email: "info@fcan.org.np",
    teamMembers: [
      {
        id: 1,
        name: "Rabi Singh",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
        email: "president@fcan.org.np",
      },
    ],
  },
  {
    id: 8,
    name: "Nepal Tea & Coffee Development Board",
    logo: "🍵",
    color: "#2a5a8c",
    slug: "nepal-tea-coffee-board",
    description:
      "Promoting Nepal's tea and coffee industry through quality enhancement, market linkages, and farmer support programs.",
    established: "1993",
    category: "Agriculture & Processing",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80",
    fullDescription:
      "The Nepal Tea and Coffee Development Board works to promote and develop Nepal's tea and coffee sectors. Through quality improvement programs, market development initiatives, and farmer support, the Board has been instrumental in establishing Nepal tea and coffee as premium products in international markets.",
    mission:
      "To develop Nepal's tea and coffee industry through quality enhancement, market expansion, and farmer empowerment.",
    vision:
      "Positioning Nepalese tea and coffee as premium products in global markets.",
    values: [
      "Quality Excellence",
      "Farmer Welfare",
      "Sustainable Agriculture",
      "Market Innovation",
    ],
    address: "Babarmahal, Kathmandu, Nepal",
    phone: "+977-1-4112057",
    email: "info@teacoffee.gov.np",
    teamMembers: [
      {
        id: 1,
        name: "Deepak Khadka",
        designation: "Executive Director",
        image:
          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
        email: "ed@teacoffee.gov.np",
      },
    ],
  },
  {
    id: 9,
    name: "Federation of Handicraft Associations of Nepal",
    logo: "🎨",
    color: "#c8a85c",
    slug: "fhan",
    description:
      "Preserving Nepal's rich handicraft heritage while opening global markets for artisan communities.",
    established: "1986",
    category: "Handicrafts & Arts",
    image:
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80",
    fullDescription:
      "The Federation of Handicraft Associations of Nepal (FHAN) represents Nepal's vibrant handicraft sector. FHAN promotes traditional craftsmanship, supports artisan communities, and facilitates market access for Nepalese handicraft products in domestic and international markets.",
    mission:
      "To preserve and promote Nepalese handicraft traditions while ensuring sustainable livelihoods for artisan communities.",
    vision:
      "Global recognition of Nepalese handicrafts as symbols of quality, culture, and craftsmanship.",
    values: [
      "Cultural Preservation",
      "Artisan Empowerment",
      "Quality Craftsmanship",
      "Market Development",
    ],
    address: "Kupondole, Lalitpur, Nepal",
    phone: "+977-1-5527264",
    email: "info@fhan.org.np",
    teamMembers: [
      {
        id: 1,
        name: "Laxman Chaudhary",
        designation: "President",
        image:
          "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
        email: "president@fhan.org.np",
      },
    ],
  },
  {
    id: 10,
    name: "Nepal Tourism Board",
    logo: "✈️",
    color: "#1a3a5c",
    slug: "nepal-tourism-board",
    description:
      "National tourism organization promoting Nepal as a premier tourist destination with sustainable tourism practices.",
    established: "1998",
    category: "Tourism & Hospitality",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    fullDescription:
      "Nepal Tourism Board (NTB) is the national tourism organization responsible for promoting Nepal as an attractive tourism destination. NTB works on destination marketing, tourism infrastructure development, and sustainable tourism practices to showcase Nepal's natural beauty, cultural heritage, and adventure opportunities to the world.",
    mission:
      "To develop and promote Nepal as a premier tourism destination through strategic marketing and sustainable practices.",
    vision:
      "Positioning Nepal as a top tourism destination that offers unique and memorable experiences.",
    values: [
      "Sustainable Tourism",
      "Cultural Respect",
      "Quality Experiences",
      "Stakeholder Collaboration",
    ],
    address: "Tourist Service Centre, Bhrikutimandap, Kathmandu",
    phone: "+977-1-4256909",
    email: "info@ntb.gov.np",
    website: "https://www.welcomenepal.com",
    teamMembers: [
      {
        id: 1,
        name: "Mani Raj Lamichhane",
        designation: "CEO",
        image:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
        email: "ceo@ntb.gov.np",
      },
    ],
    journey: [
      {
        date: "1965",
        title: "FNCCI Established",
        description:
          "Federation founded as the apex body of Nepal's private sector.",
        images: [
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
          "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
        ],
      },
      {
        date: "1985",
        title: "Provincial Structure Formed",
        description:
          "Established provincial chapters across Nepal to strengthen regional representation.",
        images: [
          "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
          "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
        ],
      },
      {
        date: "2000",
        title: "International Recognition",
        description:
          "Became a key member of global business organizations and trade facilitation networks.",
        images: [
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
          "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
        ],
      },
    ],
  },
];
export const photoAlbums: PhotoAlbum[] = [
  {
    id: "1",
    title: "1st Budget Watch FY-82/83",
    description:
      "Budget analysis and policy discussion event with industry leaders and government representatives.",
    date: "February 15, 2083",
    coverImage:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
    ],
    totalPhotos: 24,
    slug: "budget-watch-fy-82-83",
  },
  {
    id: "2",
    title: "21st Annual General Meeting",
    description:
      "Members gathering for the 21st AGM, featuring committee elections, financial reports, and strategic planning sessions.",
    date: "January 28, 2083",
    coverImage:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80",
    ],
    totalPhotos: 36,
    slug: "21st-annual-general-meeting",
  },
  {
    id: "3",
    title: "Industrial Exhibition & Trade Fair 2024",
    description:
      "Showcasing innovations from member industries, networking opportunities, and product demonstrations.",
    date: "December 10, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
    ],
    totalPhotos: 48,
    slug: "industrial-exhibition-trade-fair-2024",
  },
  {
    id: "4",
    title: "Digital Transformation Workshop",
    description:
      "Three-day intensive training on digital tools and strategies for SME growth.",
    date: "November 20, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
    ],
    totalPhotos: 18,
    slug: "digital-transformation-workshop",
  },
  {
    id: "5",
    title: "Youth Entrepreneurship Summit",
    description:
      "Empowering young entrepreneurs through mentorship, funding opportunities, and networking.",
    date: "October 5, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&q=80",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&q=80",
    ],
    totalPhotos: 30,
    slug: "youth-entrepreneurship-summit",
  },
  {
    id: "6",
    title: "Infrastructure Development Roundtable",
    description:
      "Discussion on industrial infrastructure needs with government stakeholders.",
    date: "September 12, 2082",
    coverImage:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    thumbnailImages: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&q=80",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&q=80",
    ],
    totalPhotos: 15,
    slug: "infrastructure-development-roundtable",
  },
];

export const videos: Video[] = [
  {
    id: "1",
    title: "CNI Koshi Province 2024 Year in Review",
    description:
      "Highlights of our achievements, events, and impact throughout 2024.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "January 15, 2025",
    duration: "8:45",
    category: "Annual Review",
  },
  {
    id: "2",
    title: "Industrial Summit 2025 Keynote",
    description:
      "President's keynote address on sustainable industrial growth strategies.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "February 25, 2025",
    duration: "12:30",
    category: "Events",
  },
  {
    id: "3",
    title: "Member Success Story: Tech Innovation Hub",
    description:
      "How one of our member companies transformed through digital adoption.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "February 18, 2025",
    duration: "6:20",
    category: "Success Stories",
  },
  {
    id: "4",
    title: "Export Promotion Workshop Highlights",
    description:
      "Key takeaways from our workshop on international market access.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "February 10, 2025",
    duration: "5:15",
    category: "Workshops",
  },
  {
    id: "5",
    title: "Infrastructure Development Interview",
    description:
      "Interview with the provincial minister on industrial corridor plans.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "January 28, 2025",
    duration: "15:40",
    category: "Interviews",
  },
  {
    id: "6",
    title: "New Membership Benefits Overview",
    description: "Tour of the new CNI facilities and member benefits package.",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "January 20, 2025",
    duration: "4:50",
    category: "Announcements",
  },
];

export const organizationNews: OrgNews[] = [
  // FNCCI News
  {
    id: "1",
    organizationId: 1,
    title: "FNCCI Signs Historic Trade Agreement with Indian Chamber",
    summary:
      "Landmark MoU aims to boost bilateral trade and facilitate cross-border investment between Nepal and India.",
    content:
      "The Federation of Nepalese Chambers of Commerce and Industry (FNCCI) has signed a historic Memorandum of Understanding with the Federation of Indian Chambers of Commerce and Industry (FICCI), marking a significant milestone in Nepal-India trade relations...",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
    date: "February 20, 2025",
    slug: "fncci-signs-historic-trade-agreement",
  },
  {
    id: "2",
    organizationId: 1,
    title: "FNCCI Hosts National Business Conference 2025",
    summary:
      "Over 1,000 business leaders gather to discuss economic recovery and investment opportunities.",
    content:
      "The annual National Business Conference organized by FNCCI brought together more than 1,000 industry leaders, policymakers, and entrepreneurs...",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 15, 2025",
    slug: "fncci-national-business-conference",
  },
  {
    id: "3",
    organizationId: 1,
    title: "FNCCI Launches Digital Business Portal for Members",
    summary:
      "New online platform provides business matching, market intelligence, and regulatory updates.",
    content:
      "FNCCI has launched a comprehensive digital business portal designed to enhance member services and facilitate business growth...",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
    date: "February 10, 2025",
    slug: "fncci-digital-business-portal",
  },

  // Nepal Chamber of Commerce News
  {
    id: "4",
    organizationId: 2,
    title: "Nepal Chamber Advocates for Tax Reform Package",
    summary:
      "Comprehensive proposal submitted to Ministry of Finance for SME-friendly taxation.",
    content:
      "The Nepal Chamber of Commerce has submitted a detailed tax reform proposal to the Ministry of Finance...",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    date: "February 18, 2025",
    slug: "nepal-chamber-tax-reform",
  },
  {
    id: "5",
    organizationId: 2,
    title: "Trade Mission to Bangladesh Concludes Successfully",
    summary:
      "Nepali businesses secure export agreements worth $15 million during 5-day mission.",
    content:
      "The Nepal Chamber-led trade delegation to Bangladesh has concluded with significant success...",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    date: "February 12, 2025",
    slug: "trade-mission-bangladesh",
  },

  // Nepal Bankers Association News
  {
    id: "6",
    organizationId: 3,
    title: "NBA Announces New Digital Banking Standards",
    summary:
      "Industry-wide guidelines launched to enhance cybersecurity and customer protection.",
    content:
      "The Nepal Bankers Association has announced comprehensive digital banking standards...",
    image:
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
    date: "February 16, 2025",
    slug: "nba-digital-banking-standards",
  },
];

// ── Organization Notices ──
export const organizationNotices: OrgNotice[] = [
  // FNCCI Notices
  {
    id: "1",
    organizationId: 1,
    title: "FNCCI Annual General Assembly - March 25, 2025",
    summary:
      "All member chambers and associations are invited to participate in the Annual General Assembly.",
    content:
      "The Federation of Nepalese Chambers of Commerce and Industry cordially invites all member organizations to the Annual General Assembly scheduled for March 25, 2025...",
    date: "February 22, 2025",
    isNew: true,
    slug: "fncci-annual-general-assembly",
  },
  {
    id: "2",
    organizationId: 1,
    title: "Updated Membership Fee Structure - Effective April 1, 2025",
    summary: "Revised membership fees approved by the Executive Committee.",
    content:
      "The FNCCI Executive Committee has approved a revised membership fee structure...",
    date: "February 18, 2025",
    isNew: true,
    slug: "updated-membership-fee-structure",
  },
  {
    id: "3",
    organizationId: 1,
    title: "Call for Nominations: FNCCI Excellence Awards 2025",
    summary:
      "Submit nominations for outstanding businesses and entrepreneurs by March 15.",
    content:
      "FNCCI invites nominations for the annual Excellence Awards recognizing outstanding contributions...",
    date: "February 10, 2025",
    isNew: false,
    slug: "fncci-excellence-awards-nominations",
  },

  // Nepal Chamber Notices
  {
    id: "4",
    organizationId: 2,
    title: "Nepal Chamber Executive Committee Elections - April 10, 2025",
    summary:
      "Nominations open for Executive Committee positions for term 2025-2027.",
    content:
      "The Nepal Chamber of Commerce announces elections for the Executive Committee...",
    date: "February 20, 2025",
    isNew: true,
    slug: "executive-committee-elections",
  },
];

// ── Organization FAQs ──
export const organizationFaqs: OrgFaq[] = [
  // FNCCI FAQs
  {
    id: 1,
    organizationId: 1,
    question: "How can my business become a member of FNCCI?",
    answer:
      "Membership in FNCCI is available through your local chamber of commerce or district industry association. Contact your regional chamber to initiate the membership process. FNCCI operates through a federated structure with representation from all provinces.",
  },
  {
    id: 2,
    organizationId: 1,
    question: "What services does FNCCI provide to members?",
    answer:
      "FNCCI offers policy advocacy, business matchmaking, trade mission facilitation, regulatory guidance, training programs, international networking opportunities, and representation in government consultations. Members also gain access to research reports, market intelligence, and preferential rates for FNCCI events.",
  },
  {
    id: 3,
    organizationId: 1,
    question: "How does FNCCI advocate for business interests?",
    answer:
      "FNCCI regularly engages with government ministries, regulatory bodies, and international organizations to advocate for policies that support business growth. We submit policy recommendations, participate in legislative consultations, and organize dialogue platforms between the private sector and government.",
  },
  {
    id: 4,
    organizationId: 1,
    question: "Can FNCCI help with export-related issues?",
    answer:
      "Yes, FNCCI's Trade Promotion Department provides comprehensive export support including market research, trade mission organization, dispute resolution, customs facilitation, and connections with foreign buyers. We also issue certificates of origin and other trade documents.",
  },
  {
    id: 5,
    organizationId: 1,
    question: "Does FNCCI organize training programs?",
    answer:
      "FNCCI regularly conducts training workshops, seminars, and capacity building programs on topics such as business management, export procedures, quality standards, digital transformation, and regulatory compliance. Check our events calendar for upcoming programs.",
  },

  // Nepal Chamber FAQs
  {
    id: 6,
    organizationId: 2,
    question:
      "What is the difference between Nepal Chamber of Commerce and FNCCI?",
    answer:
      "Nepal Chamber of Commerce is one of the founding members of FNCCI. While FNCCI is the apex federation representing the entire private sector, Nepal Chamber focuses specifically on trade and commerce activities in Kathmandu valley and provides direct business services to its members.",
  },
  {
    id: 7,
    organizationId: 2,
    question: "How can I participate in Nepal Chamber's trade missions?",
    answer:
      "Nepal Chamber organizes regular trade missions to various countries. Members can express interest through the Chamber office, and participation is subject to relevance to the target market and availability of slots. Prior registration and payment of mission fees are required.",
  },
  {
    id: 8,
    organizationId: 2,
    question: "Does Nepal Chamber provide trade documentation services?",
    answer:
      "Yes, Nepal Chamber issues certificates of origin, commercial invoices, and other trade documents required for import/export. Members can visit our documentation desk during office hours.",
  },

  // Nepal Bankers Association (ADD)
  {
    id: 9,
    organizationId: 3,
    question: "How does NBA support banking innovation?",
    answer:
      "NBA encourages innovation through industry forums, pilot programs for new technologies, and policy advocacy for fintech-friendly regulations. We also organize workshops and training on emerging banking technologies.",
  },
  {
    id: 10,
    organizationId: 3,
    question: "What dispute resolution services does NBA provide?",
    answer:
      "NBA facilitates dispute resolution between member banks and also between banks and customers through a dedicated grievance handling mechanism. We work to ensure fair practices across the banking sector.",
  },
];

// ── CNI Koshi Province Journey ──
export const cniJourney: JourneyMilestone[] = [
  {
    date: "2010",
    title: "CNI Koshi Province Founded",
    description:
      "The Confederation of Nepalese Industries - Koshi Province was officially established to represent and advocate for the industrial sector in the eastern region of Nepal.",
    images: [
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    ],
  },
  {
    date: "2012",
    title: "First Regional Industrial Summit",
    description:
      "Successfully organized the inaugural Regional Industrial Summit, bringing together over 300 industry leaders and policymakers to discuss industrial development strategies.",
    images: [
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    ],
  },
  {
    date: "2015",
    title: "Infrastructure Advocacy Success",
    description:
      "Our advocacy efforts led to significant government investment in industrial infrastructure, including the development of three new industrial parks in Koshi Province.",
    images: [
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    ],
  },
  {
    date: "2018",
    title: "Membership Milestone: 500+ Industries",
    description:
      "Reached a significant milestone with over 500 member industries representing diverse sectors from manufacturing to services across all 14 districts of Koshi Province.",
    images: [
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80",
    ],
  },
  {
    date: "2020",
    title: "Digital Transformation Initiative",
    description:
      "Launched comprehensive digital services platform for members, including online business matchmaking, regulatory guidance, and virtual training programs during the pandemic.",
    images: [
      "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80",
    ],
  },
  {
    date: "2023",
    title: "International Partnerships Expanded",
    description:
      "Established strategic partnerships with chambers of commerce in India, Bangladesh, and China, facilitating cross-border trade and investment opportunities for member industries.",
    images: [
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
      "https://images.unsplash.com/photo-1541354329998-14f9df1f587c?w=600&q=80",
    ],
  },
  {
    date: "2025",
    title: "Sustainability & Innovation Focus",
    description:
      "Launched green industry certification program and innovation hub to support member industries in adopting sustainable practices and emerging technologies.",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&q=80",
    ],
  },
];

export const otherOrganizations: Organization[] = [
  {
    id: 101,
    name: "Ministry of Industry, Commerce and Supplies",
    logo: "🏛️",
    color: "#1a3a5c",
    slug: "moics",
    description:
      "Government ministry responsible for industrial policy, trade promotion, and business regulation in Nepal.",
    established: "1951",
    category: "Government Ministry",
    image:
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=800&q=80",
    fullDescription:
      "The Ministry of Industry, Commerce and Supplies is the central government body responsible for formulating and implementing policies related to industrial development, trade promotion, and supply management in Nepal.",
    mission:
      "To promote industrial and commercial development through progressive policies and create an enabling environment for private sector growth.",
    vision:
      "A vibrant industrial and commercial sector driving Nepal's economic prosperity.",
    values: [
      "Policy Excellence",
      "Trade Facilitation",
      "Private Sector Partnership",
      "Regulatory Efficiency",
    ],
    address: "Singha Durbar, Kathmandu, Nepal",
    phone: "+977-1-4211579",
    email: "info@moics.gov.np",
    website: "https://www.moics.gov.np",
    teamMembers: [
      {
        id: 1,
        name: "Hon. Minister",
        designation: "Minister",
        image:
          "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
        email: "minister@moics.gov.np",
      },
    ],
    journey: [
      {
        date: "1951",
        title: "Ministry Established",
        description:
          "Founded to oversee Nepal's industrial and commercial development.",
        images: [
          "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
          "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
        ],
      },
      {
        date: "1992",
        title: "Liberalization Era",
        description:
          "Spearheaded economic liberalization and private sector friendly reforms.",
        images: [
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
          "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
        ],
      },
    ],
  },
  {
    id: 102,
    name: "World Trade Organization (WTO) Nepal",
    logo: "🌐",
    color: "#2a5a8c",
    slug: "wto-nepal",
    description:
      "Nepal's interface with the global trading system, working to integrate Nepali businesses into international markets.",
    established: "2004",
    category: "International Organization",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80",
    fullDescription:
      "Since joining the WTO in 2004, Nepal has been actively working to integrate its economy into the global trading system while protecting the interests of least developed countries.",
    mission:
      "To facilitate Nepal's integration into global trade through adherence to WTO principles and agreements.",
    vision:
      "A Nepal that benefits fully from participation in the rule-based multilateral trading system.",
    values: [
      "Fair Trade",
      "Market Access",
      "Capacity Building",
      "International Cooperation",
    ],
    address: "Ministry of Commerce, Kathmandu, Nepal",
    phone: "+977-1-4211234",
    email: "wto@mocs.gov.np",
    website: "https://www.wto.org",
  },
  {
    id: 103,
    name: "Nepal Rastra Bank",
    logo: "🏦",
    color: "#c8a85c",
    slug: "nepal-rastra-bank",
    description:
      "Central bank of Nepal, regulating monetary policy, financial institutions, and foreign exchange management.",
    established: "1956",
    category: "Financial Institution",
    image:
      "https://images.unsplash.com/photo-1541354329998-14f9df1f587c?w=800&q=80",
    fullDescription:
      "Nepal Rastra Bank serves as the central bank of Nepal, responsible for monetary policy, financial sector regulation, and maintaining price stability.",
    mission:
      "To maintain price and financial stability and facilitate economic growth.",
    vision:
      "A credible central bank supporting sustainable and inclusive economic growth.",
    values: [
      "Price Stability",
      "Financial Inclusion",
      "Regulatory Excellence",
      "Economic Development",
    ],
    address: "Baluwatar, Kathmandu, Nepal",
    phone: "+977-1-4410158",
    email: "info@nrb.org.np",
    website: "https://www.nrb.org.np",
  },
  {
    id: 104,
    name: "Investment Board Nepal",
    logo: "💼",
    color: "#1a3a5c",
    slug: "investment-board-nepal",
    description:
      "Government agency facilitating large-scale domestic and foreign investment in strategic sectors.",
    established: "2011",
    category: "Investment Promotion",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    fullDescription:
      "Investment Board Nepal is a high-powered government agency established to facilitate and promote large-scale investments in Nepal's infrastructure and priority sectors.",
    mission:
      "To attract, facilitate, and promote domestic and foreign investment in Nepal.",
    vision:
      "Positioning Nepal as an attractive investment destination in South Asia.",
    values: [
      "Investment Facilitation",
      "Transparency",
      "Efficiency",
      "Sustainable Development",
    ],
    address: "ICC Complex, New Baneshwor, Kathmandu",
    phone: "+977-1-4475277",
    email: "info@ibn.gov.np",
    website: "https://www.ibn.gov.np",
  },
  {
    id: 105,
    name: "Asian Development Bank (ADB) Nepal",
    logo: "🌏",
    color: "#2a5a8c",
    slug: "adb-nepal",
    description:
      "Regional development bank supporting Nepal through loans, grants, and technical assistance for infrastructure and social development.",
    established: "1966",
    category: "Development Partner",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    fullDescription:
      "The Asian Development Bank has been a key development partner of Nepal since 1966, providing financial and technical support for infrastructure, energy, and social sector projects.",
    mission:
      "To support Nepal's development through strategic investments in infrastructure and capacity building.",
    vision: "A prosperous, inclusive, resilient, and sustainable Nepal.",
    values: ["Partnerships", "Innovation", "Sustainability", "Results Focus"],
    address: "Sanepa, Lalitpur, Nepal",
    phone: "+977-1-5435009",
    email: "adbnepal@adb.org",
    website: "https://www.adb.org/nepal",
  },
];

// Generate photos for each album (in real app, these come from API)
export function getAlbumPhotos(albumId: string): Photo[] {
  const album = photoAlbums.find((a) => a.id === albumId);
  if (!album) return [];

  // Generate dummy photos based on album's totalPhotos
  return Array.from({ length: album.totalPhotos }, (_, i) => ({
    id: `${albumId}-photo-${i + 1}`,
    url: album.thumbnailImages[i % album.thumbnailImages.length],
    caption: `Photo ${i + 1} from ${album.title}`,
    albumId,
  }));
}
