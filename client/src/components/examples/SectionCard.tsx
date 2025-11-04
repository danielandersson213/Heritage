import { SectionCard } from "../SectionCard";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";

export default function SectionCardExample() {
  return (
    <div className="p-8 max-w-sm">
      <SectionCard
        title="St. Mary's Church Restoration"
        description="Photographs documenting the 1925 restoration of our historic church, including architectural details and community involvement."
        imageUrl={villageImage}
        category="Villages"
        date="Added Dec 2024"
        link="/villages/1"
      />
    </div>
  );
}
