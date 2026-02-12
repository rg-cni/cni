import type {
  HeroSlide, Message, Mission, NewsNoticeItem,
  Organization, NewsItem, Faq, Stat, TeamMember,
  Notice,PhotoAlbum, Video,Photo,Staff} from "./types";

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Empowering Industries Across Koshi Province",
    subtitle: "Building a competitive, innovation-driven industrial ecosystem for sustainable growth",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80",
  },
  {
    id: 2,
    title: "Driving Economic Transformation",
    subtitle: "Connecting businesses, fostering collaboration, and creating opportunities",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80",
  },
  {
    id: 3,
    title: "Innovation & Sustainable Development",
    subtitle: "Pioneering industrial excellence through technology and sustainable practices",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1920&q=80",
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
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 25, 2025",
    category: "Events",
  },
  {
    id: "2",
    title: "New Industrial Corridor Proposed Along Eastern Highway",
    summary:
      "A transformative industrial corridor spanning 120km is being proposed to boost manufacturing capabilities and create thousands of employment opportunities.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    date: "February 18, 2025",
    category: "Development",
  },
  {
    id: "3",
    title: "Digital Transformation Workshop for SMEs Successfully Concluded",
    summary:
      "The three-day workshop equipped over 200 small and medium enterprises with essential digital tools and strategies for business growth.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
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

// Add to existing lib/data.ts

import type { Staff } from "./types";

export const staff: Staff[] = [
  {
    id: 1,
    name: "Ghanashyam Ojha",
    designation: "Director General",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    email: "dg@cni.org.np",
    phone: "5111122",
    address: "Thapathali",
    order: 1,
  },
  {
    id: 2,
    name: "Megh Nath Neupane",
    designation: "Sr. Advisor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    email: "megh.neupane@cni.org.np",
    phone: "5111123",
    address: "Biratnagar",
    order: 2,
  },
  {
    id: 3,
    name: "Rajeev Majgaiyan",
    designation: "Sr. Director",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    email: "Rajeev@cni.org.np",
    phone: "5111124",
    address: "Biratnagar",
    order: 3,
  },
  {
    id: 4,
    name: "Prayasha K.C.",
    designation: "Director",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    email: "prayasha@cni.org.np",
    phone: "5111125",
    address: "Biratnagar",
    order: 4,
  },
  {
    id: 5,
    name: "Bishnu Prasad Adhikari",
    designation: "Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    email: "bishnu.adhikari@cni.org.np",
    phone: "5111122",
    address: "Thapathali",
    order: 5,
  },
  {
    id: 6,
    name: "Niraj Pradhan",
    designation: "Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    email: "niraj@cni.org.np",
    phone: "5111126",
    address: "Biratnagar",
    order: 6,
  },
  {
    id: 7,
    name: "Madhav Bista",
    designation: "Senior Officer",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80",
    email: "madhav@cni.org.np",
    phone: "5111127",
    address: "Biratnagar",
    order: 7,
  },
  {
    id: 8,
    name: "Anjali Shrestha",
    designation: "Communications Officer",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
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
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80",
    bio: "Leading CNI Koshi Province with a vision to transform the industrial landscape of the region.",
  },
  {
    id: 2,
    name: "Sunita Rai",
    designation: "Vice President",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80",
    bio: "Championing women entrepreneurship and sustainable business practices across the province.",
  },
  {
    id: 3,
    name: "Bikram Thapa",
    designation: "General Secretary",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "Coordinating inter-industry collaborations and government liaisons for policy reforms.",
  },
  {
    id: 4,
    name: "Anita Karki",
    designation: "Treasurer",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Ensuring financial transparency and strategic allocation of resources for maximum impact.",
  },
  {
    id: 5,
    name: "Deepak Mishra",
    designation: "Executive Member",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    bio: "Driving digital transformation initiatives across member industries.",
  },
  {
    id: 6,
    name: "Puja Shrestha",
    designation: "Executive Member",
    image: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?w=400&q=80",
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
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 25, 2025",
    category: "News",
    slug: "regional-industrial-summit-2025",
  },
  {
    id: "2",
    title: "New Industrial Corridor Proposed Along Eastern Highway",
    summary:
      "A transformative industrial corridor spanning 120km is being proposed to boost manufacturing capabilities and create thousands of employment opportunities.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    date: "February 18, 2025",
    category: "News",
    slug: "new-industrial-corridor-eastern-highway",
  },
  {
    id: "3",
    title: "Digital Transformation Workshop for SMEs Successfully Concluded",
    summary:
      "The three-day workshop equipped over 200 small and medium enterprises with essential digital tools and strategies for business growth.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
    date: "February 5, 2025",
    category: "Announcement",
    slug: "partnership-nrb-credit-facility",
  },
  {
    id: "9",
    title: "Office Relocation Notice: New CNI Koshi Headquarters",
    summary:
      "Our new office at Koshi Trade Center, Biratnagar will be operational from March 1, 2025. The facility features modern meeting halls, co-working spaces, and member lounges.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    date: "January 28, 2025",
    category: "Announcement",
    slug: "office-relocation-new-headquarters",
  },
];

// UPDATE sisterOrganizations with richer data for card display
export const sisterOrganizations: Organization[] = [
  {
    id: 1,
    name: "Federation of Nepalese Chambers of Commerce and Industry (FNCCI)",
    logo: "🏭",
    color: "#1a3a5c",
    website: "https://www.fncci.org",
    description:
      "The apex body of the private sector in Nepal, representing over 200,000 businesses across all seven provinces.",
    established: "1965",
    category: "Chamber of Commerce",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    id: 2,
    name: "Nepal Chamber of Commerce",
    logo: "🏛️",
    color: "#2a5a8c",
    website: "https://www.nepalchamber.org",
    description:
      "Leading chamber promoting trade, commerce, and industry development through policy advocacy and business networking.",
    established: "1952",
    category: "Chamber of Commerce",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    id: 3,
    name: "Nepal Bankers Association",
    logo: "🏦",
    color: "#c8a85c",
    website: "https://www.nba.org.np",
    description:
      "Association of commercial banks working to strengthen the banking sector and promote financial literacy nationwide.",
    established: "1974",
    category: "Financial Sector",
    image: "https://images.unsplash.com/photo-1541354329998-14f9df1f587c?w=600&q=80",
  },
  {
    id: 4,
    name: "Hotel Association Nepal (HAN)",
    logo: "🏨",
    color: "#1a3a5c",
    website: "https://www.han.org.np",
    description:
      "Representing Nepal's hospitality industry, promoting tourism infrastructure and service excellence standards.",
    established: "1968",
    category: "Tourism & Hospitality",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80",
  },
  {
    id: 5,
    name: "Garment Association Nepal (GAN)",
    logo: "👔",
    color: "#2a5a8c",
    website: "#",
    description:
      "Leading association of garment manufacturers and exporters, advocating for textile industry growth and export expansion.",
    established: "1984",
    category: "Manufacturing",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
  },
  {
    id: 6,
    name: "Computer Association of Nepal (CAN)",
    logo: "💻",
    color: "#c8a85c",
    website: "https://www.can.org.np",
    description:
      "Nepal's premier ICT industry association driving digital transformation and technology innovation initiatives.",
    established: "1992",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80",
  },
  {
    id: 7,
    name: "Federation of Contractors Association of Nepal (FCAN)",
    logo: "🏗️",
    color: "#1a3a5c",
    website: "#",
    description:
      "Representing construction contractors nationwide, ensuring quality standards and timely project delivery.",
    established: "1978",
    category: "Construction",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
  },
  {
    id: 8,
    name: "Nepal Tea & Coffee Development Board",
    logo: "🍵",
    color: "#2a5a8c",
    website: "#",
    description:
      "Promoting Nepal's tea and coffee industry through quality enhancement, market linkages, and farmer support programs.",
    established: "1993",
    category: "Agriculture & Processing",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80",
  },
  {
    id: 9,
    name: "Federation of Handicraft Associations of Nepal (FHAN)",
    logo: "🎨",
    color: "#c8a85c",
    website: "#",
    description:
      "Preserving Nepal's rich handicraft heritage while opening global markets for artisan communities.",
    established: "1986",
    category: "Handicrafts & Arts",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=600&q=80",
  },
  {
    id: 10,
    name: "Nepal Tourism Board",
    logo: "✈️",
    color: "#1a3a5c",
    website: "https://www.welcomenepal.com",
    description:
      "National tourism organization promoting Nepal as a premier tourist destination with sustainable tourism practices.",
    established: "1998",
    category: "Tourism & Hospitality",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
];

export const photoAlbums: PhotoAlbum[] = [
  {
    id: "1",
    title: "1st Budget Watch FY-82/83",
    description: "Budget analysis and policy discussion event with industry leaders and government representatives.",
    date: "February 15, 2083",
    coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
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
    description: "Members gathering for the 21st AGM, featuring committee elections, financial reports, and strategic planning sessions.",
    date: "January 28, 2083",
    coverImage: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&q=80",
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
    description: "Showcasing innovations from member industries, networking opportunities, and product demonstrations.",
    date: "December 10, 2082",
    coverImage: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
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
    description: "Three-day intensive training on digital tools and strategies for SME growth.",
    date: "November 20, 2082",
    coverImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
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
    description: "Empowering young entrepreneurs through mentorship, funding opportunities, and networking.",
    date: "October 5, 2082",
    coverImage: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=80",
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
    description: "Discussion on industrial infrastructure needs with government stakeholders.",
    date: "September 12, 2082",
    coverImage: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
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
    description: "Highlights of our achievements, events, and impact throughout 2024.",
    thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "January 15, 2025",
    duration: "8:45",
    category: "Annual Review",
  },
  {
    id: "2",
    title: "Industrial Summit 2025 Keynote",
    description: "President's keynote address on sustainable industrial growth strategies.",
    thumbnailUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "February 25, 2025",
    duration: "12:30",
    category: "Events",
  },
  {
    id: "3",
    title: "Member Success Story: Tech Innovation Hub",
    description: "How one of our member companies transformed through digital adoption.",
    thumbnailUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "February 18, 2025",
    duration: "6:20",
    category: "Success Stories",
  },
  {
    id: "4",
    title: "Export Promotion Workshop Highlights",
    description: "Key takeaways from our workshop on international market access.",
    thumbnailUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "February 10, 2025",
    duration: "5:15",
    category: "Workshops",
  },
  {
    id: "5",
    title: "Infrastructure Development Interview",
    description: "Interview with the provincial minister on industrial corridor plans.",
    thumbnailUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "January 28, 2025",
    duration: "15:40",
    category: "Interviews",
  },
  {
    id: "6",
    title: "New Membership Benefits Overview",
    description: "Tour of the new CNI facilities and member benefits package.",
    thumbnailUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    date: "January 20, 2025",
    duration: "4:50",
    category: "Announcements",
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