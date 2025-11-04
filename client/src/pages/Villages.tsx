import SectionPage from "./SectionPage";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import cinemaImage from "@assets/generated_images/Vintage_cinema_theater_facade_5c4d6592.png";
import itemsImage from "@assets/generated_images/Historical_artifacts_collection_display_b8e0fda7.png";

const items = [
  {
    title: "St. Mary's Church Restoration",
    description: "Photographs documenting the 1925 restoration of our historic church, including architectural details and community involvement in the preservation effort.",
    imageUrl: villageImage,
    category: "Villages",
    date: "1925",
    link: "/villages/1",
  },
  {
    title: "Main Street in the 1930s",
    description: "Collection of photographs showing the evolution of our main commercial street during the Great Depression era.",
    imageUrl: cinemaImage,
    category: "Villages",
    date: "1930-1939",
    link: "/villages/2",
  },
  {
    title: "Village Square Monuments",
    description: "Historical markers and monuments erected in the village square commemorating significant local events and figures.",
    imageUrl: itemsImage,
    category: "Villages",
    date: "1890-1950",
    link: "/villages/3",
  },
  {
    title: "Old Town Hall",
    description: "Architectural drawings and photographs of the original town hall building before its demolition in 1965.",
    imageUrl: villageImage,
    category: "Villages",
    date: "1885-1965",
    link: "/villages/4",
  },
  {
    title: "Village Green Celebrations",
    description: "Annual community gatherings and celebrations held on the village green throughout the 20th century.",
    imageUrl: cinemaImage,
    category: "Villages",
    date: "1900-1980",
    link: "/villages/5",
  },
  {
    title: "Historic Bridge Construction",
    description: "Documentation of the stone bridge construction that connected the village to neighboring communities in 1912.",
    imageUrl: itemsImage,
    category: "Villages",
    date: "1912",
    link: "/villages/6",
  },
];

export default function Villages() {
  return (
    <SectionPage
      title="Historic Villages"
      description="Explore the architectural heritage and community evolution of our local villages through photographs and historical records"
      heroImage={villageImage}
      items={items}
    />
  );
}
