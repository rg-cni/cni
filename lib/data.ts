import type {
  HeroSlide, Message, Mission, Notice,
  Organization, NewsItem, Faq, Stat, TeamMember} from "./types";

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

export const sisterOrganizations: Organization[] = [
  { id: 1, name: "Nepal Chamber of Commerce", logo: "🏛️", color: "#1a3a5c" },
  { id: 2, name: "FNCCI", logo: "🏭", color: "#2a5a8c" },
  { id: 3, name: "Nepal Bankers Association", logo: "🏦", color: "#c8a85c" },
  { id: 4, name: "Hotel Association Nepal", logo: "🏨", color: "#1a3a5c" },
  { id: 5, name: "Garment Association", logo: "👔", color: "#2a5a8c" },
  { id: 6, name: "IT Association Nepal", logo: "💻", color: "#c8a85c" },
  { id: 7, name: "Construction Association", logo: "🏗️", color: "#1a3a5c" },
  { id: 8, name: "Tea & Coffee Association", logo: "🍵", color: "#2a5a8c" },
  { id: 9, name: "Handicraft Association", logo: "🎨", color: "#c8a85c" },
  { id: 10, name: "Tourism Board Nepal", logo: "✈️", color: "#1a3a5c" },
];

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