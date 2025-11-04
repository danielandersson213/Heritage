import { useQuery } from "@tanstack/react-query";
import SectionPage from "./SectionPage";
import schoolImage from "@assets/generated_images/Historic_schoolhouse_interior_692aefb7.png";
import type { Item } from "@shared/schema";

export default function Schools() {
  const { data: items = [], isLoading } = useQuery<Item[]>({
    queryKey: ["/api/items", { category: "School" }],
  });

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  return (
    <SectionPage
      title="School Records & History"
      description="Educational heritage documenting students, teachers, and the evolution of learning in our community"
      heroImage={schoolImage}
      items={items.map(item => ({
        title: item.title,
        description: item.description,
        imageUrl: schoolImage,
        category: item.category,
        date: item.date || undefined,
        link: `/school/${item.id}`,
      }))}
    />
  );
}
