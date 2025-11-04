import { useQuery } from "@tanstack/react-query";
import SectionPage from "./SectionPage";
import peopleImage from "@assets/generated_images/Historical_community_portrait_collage_776f59fe.png";
import type { Item } from "@shared/schema";

export default function Nicknames() {
  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ["/api/items", { category: "Nicknames" }],
  });

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <SectionPage
      title="Historical Nicknames"
      description="Colorful monikers and the stories behind the memorable characters who shaped our community"
      heroImage={peopleImage}
      items={items.map(item => ({
        title: item.title,
        description: item.description,
        imageUrl: peopleImage,
        category: item.category,
        date: item.date || undefined,
        link: `/nicknames/${item.id}`,
      }))}
    />
  );
}
