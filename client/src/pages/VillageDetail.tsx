import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import DetailPage from "./DetailPage";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import type { Item } from "@shared/schema";

export default function VillageDetail() {
  const [, params] = useRoute("/villages/:id");
  const id = params?.id;

  const { data: item, isLoading } = useQuery<Item>({
    queryKey: ["/api/items", id],
    enabled: !!id,
  });

  const { data: relatedItems = [] } = useQuery<Item[]>({
    queryKey: ["/api/items", { category: "Villages" }],
  });

  if (isLoading || !item) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  const related = relatedItems
    .filter(i => i.id !== item.id)
    .slice(0, 3)
    .map(i => ({
      title: i.title,
      description: i.description,
      imageUrl: villageImage,
      category: i.category,
      date: i.date || undefined,
      link: `/villages/${i.id}`,
    }));

  return (
    <DetailPage
      title={item.title}
      imageUrl={villageImage}
      category={item.category}
      date={item.date || ""}
      location={item.location || undefined}
      contributor={item.contributor || undefined}
      source={item.source || undefined}
      content={item.content}
      relatedItems={related}
    />
  );
}
