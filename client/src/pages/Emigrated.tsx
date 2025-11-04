import { useQuery } from "@tanstack/react-query";
import SectionPage from "./SectionPage";
import peopleImage from "@assets/generated_images/Historical_community_portrait_collage_776f59fe.png";
import type { Item } from "@shared/schema";

export default function Emigrated() {
  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ["/api/items", { category: "Emigrated" }],
  });

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <SectionPage
      title="Emigration Records"
      description="Stories and documents of community members who emigrated to new lands, preserving connections to their heritage"
      heroImage={peopleImage}
      items={items.map(item => ({
        title: item.title,
        description: item.description,
        imageUrl: peopleImage,
        category: item.category,
        date: item.date || undefined,
        link: `/emigrated/${item.id}`,
      }))}
    />
  );
}
