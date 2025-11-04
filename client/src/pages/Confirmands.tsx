import { useQuery } from "@tanstack/react-query";
import SectionPage from "./SectionPage";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import type { Item } from "@shared/schema";

export default function Confirmands() {
  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ["/api/items", { category: "Confirmands" }],
  });

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <SectionPage
      title="Confirmation Records"
      description="Religious confirmation records documenting important milestones in the spiritual lives of community members"
      heroImage={villageImage}
      items={items.map(item => ({
        title: item.title,
        description: item.description,
        imageUrl: villageImage,
        category: item.category,
        date: item.date || undefined,
        link: `/confirmands/${item.id}`,
      }))}
    />
  );
}
