import { createFileRoute } from "@tanstack/react-router";

import { GiftExperience } from "@/components/gift/GiftExperience";

const TITLE = "حكايتنا — هدية رأس السنة ٢٠٢٧";
const DESCRIPTION = "هدية تفاعلية لليلة رأس السنة: ظرف مختوم، رسالة تُكتب أمامكِ، ألبوم ذكريات، لحن وأمنية للعام الجديد.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return <GiftExperience />;
}
