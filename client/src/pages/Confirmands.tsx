import SectionPage from "./SectionPage";
import peopleImage from "@assets/generated_images/Historical_community_portrait_collage_776f59fe.png";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import schoolImage from "@assets/generated_images/Historic_schoolhouse_interior_692aefb7.png";

const items = [
  {
    title: "1920 Confirmation Class at St. Mary's",
    description: "Formal group photograph of the confirmation class, including names and family backgrounds of all confirmands.",
    imageUrl: villageImage,
    category: "Confirmands",
    date: "1920",
    link: "/confirmands/1",
  },
  {
    title: "St. John's Lutheran Confirmation Records 1895-1910",
    description: "Complete confirmation registry with dates, sponsors, and scriptural verses for each confirmand.",
    imageUrl: peopleImage,
    category: "Confirmands",
    date: "1895-1910",
    link: "/confirmands/2",
  },
  {
    title: "Catholic Confirmation Ceremony 1935",
    description: "Photographs and documentation from the Diocese confirmation ceremony held at the cathedral.",
    imageUrl: schoolImage,
    category: "Confirmands",
    date: "1935",
    link: "/confirmands/3",
  },
  {
    title: "Methodist Youth Confirmation 1950s",
    description: "Collection of confirmation certificates and photographs from the Methodist church's youth programs.",
    imageUrl: peopleImage,
    category: "Confirmands",
    date: "1950-1959",
    link: "/confirmands/4",
  },
];

export default function Confirmands() {
  return (
    <SectionPage
      title="Confirmation Records"
      description="Religious confirmation records documenting important milestones in the spiritual lives of community members"
      heroImage={villageImage}
      items={items}
    />
  );
}
