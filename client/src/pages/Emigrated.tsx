import SectionPage from "./SectionPage";
import peopleImage from "@assets/generated_images/Historical_community_portrait_collage_776f59fe.png";
import newsImage from "@assets/generated_images/Vintage_newspaper_front_page_f29c9d36.png";
import itemsImage from "@assets/generated_images/Historical_artifacts_collection_display_b8e0fda7.png";

const items = [
  {
    title: "Immigration to America 1880-1920",
    description: "Records and correspondence from families who emigrated to the United States, including ship manifests and settlement letters.",
    imageUrl: peopleImage,
    category: "Emigrated",
    date: "1880-1920",
    link: "/emigrated/1",
  },
  {
    title: "Australian Migration Wave 1950s",
    description: "Documentation of post-war emigration to Australia, featuring departure photographs and new life correspondence.",
    imageUrl: newsImage,
    category: "Emigrated",
    date: "1950-1960",
    link: "/emigrated/2",
  },
  {
    title: "Passport and Travel Documents Collection",
    description: "Historical passports, visas, and travel permits from emigrants spanning multiple generations.",
    imageUrl: itemsImage,
    category: "Emigrated",
    date: "1900-1970",
    link: "/emigrated/3",
  },
  {
    title: "Letters from the New World",
    description: "Correspondence sent back home from emigrants describing their new lives and journeys abroad.",
    imageUrl: peopleImage,
    category: "Emigrated",
    date: "1890-1950",
    link: "/emigrated/4",
  },
  {
    title: "Emigration to Canada 1920s",
    description: "Family histories and photographs documenting the Canadian emigration movement of the 1920s.",
    imageUrl: newsImage,
    category: "Emigrated",
    date: "1920-1930",
    link: "/emigrated/5",
  },
];

export default function Emigrated() {
  return (
    <SectionPage
      title="Emigration Records"
      description="Stories and documents of community members who emigrated to new lands, preserving connections to their heritage"
      heroImage={peopleImage}
      items={items}
    />
  );
}
