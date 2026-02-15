import type { Faq } from "@/lib/types";
import api from "@/lib/axios";

// Static fallback data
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

// API response type
interface FaqApiResponse {
  data: {
    id: string;
    question: string;
    answer: string;
  }[];
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  start: string;
  offset: string;
  count: number;
}

/**
 * Fetches FAQs from the API.
 * Falls back to static data if the API call fails or returns empty.
 */
export async function fetchFaqs(): Promise<Faq[]> {
  try {
    const response = await api.get<FaqApiResponse>("/api/faqs/null");
    const json = response.data;

    if (!json.data || json.data.length === 0) {
      console.warn("FAQ API returned empty data, using fallback.");
      return faqs;
    }

    return json.data.map((item, index) => ({
      id: Number(item.id) || index + 1,
      question: item.question,
      answer: item.answer,
    }));
  } catch (error) {
    console.error("Failed to fetch FAQs from API:", error);
    return faqs;
  }
}
