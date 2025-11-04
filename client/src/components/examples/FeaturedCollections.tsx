import { FeaturedCollections } from "../FeaturedCollections";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import cinemaImage from "@assets/generated_images/Vintage_cinema_theater_facade_5c4d6592.png";
import firefighterImage from "@assets/generated_images/Historic_firefighter_brigade_photo_3fa32e40.png";

const collections = [
  {
    title: "Historic Villages",
    description: "Explore the evolution of our local communities",
    imageUrl: villageImage,
    link: "/villages",
    itemCount: 127,
  },
  {
    title: "Cinema Heritage",
    description: "A visual journey through our theatrical history",
    imageUrl: cinemaImage,
    link: "/cinema",
    itemCount: 89,
  },
  {
    title: "Firefighter Legacy",
    description: "Honoring those who protected our communities",
    imageUrl: firefighterImage,
    link: "/firefighters",
    itemCount: 64,
  },
];

export default function FeaturedCollectionsExample() {
  return <FeaturedCollections collections={collections} />;
}
