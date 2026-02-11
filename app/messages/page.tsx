import { PageHero } from "@/components/layout/PageHero";
import { MessagesContent } from "./_components/MessagesContent";
import { getMessages } from "@/lib/api";

export const metadata = {
  title: "Leadership Messages | CNI Koshi Province",
  description:
    "Messages from the President, Vice President, General Secretary, and leadership of CNI Koshi Province.",
};

export default async function MessagesPage() {
  const messages = await getMessages();

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Messages from Our Leaders"
        description="Insights, vision and direction from the executive committee of CNI Koshi Province."
        breadcrumbs={[{ label: "Messages" }]}
      />
      <MessagesContent messages={messages} />
    </>
  );
}