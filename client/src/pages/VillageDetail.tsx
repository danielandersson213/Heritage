import DetailPage from "./DetailPage";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import cinemaImage from "@assets/generated_images/Vintage_cinema_theater_facade_5c4d6592.png";
import itemsImage from "@assets/generated_images/Historical_artifacts_collection_display_b8e0fda7.png";

const relatedItems = [
  {
    title: "Main Street in the 1930s",
    description: "Collection of photographs showing the evolution of our main commercial street.",
    imageUrl: cinemaImage,
    category: "Villages",
    date: "1930-1939",
    link: "/villages/2",
  },
  {
    title: "Village Square Monuments",
    description: "Historical markers and monuments erected in the village square.",
    imageUrl: itemsImage,
    category: "Villages",
    date: "1890-1950",
    link: "/villages/3",
  },
  {
    title: "Old Town Hall",
    description: "Architectural drawings and photographs of the original town hall building.",
    imageUrl: villageImage,
    category: "Villages",
    date: "1885-1965",
    link: "/villages/4",
  },
];

export default function VillageDetail() {
  return (
    <DetailPage
      title="St. Mary's Church Restoration"
      imageUrl={villageImage}
      category="Villages"
      date="1925"
      location="Village Center, Historic District"
      contributor="Thomas Anderson Collection"
      source="Original photographs donated by the Anderson family, digitized 2024"
      content="This comprehensive collection documents the extensive restoration work undertaken on St. Mary's Church in 1925. The photographs capture every phase of the restoration process, from the initial assessment of structural damage to the final unveiling of the restored Gothic Revival architecture. The project was a community effort, with local craftsmen working alongside preservation specialists to maintain the building's historical integrity while ensuring its structural soundness for future generations. The restoration included the repair of the stone façade, replacement of deteriorated wooden elements, and careful cleaning of the stained glass windows. These images serve as an important record of both the church's architectural features and the community's dedication to preserving its heritage."
      relatedItems={relatedItems}
    />
  );
}
