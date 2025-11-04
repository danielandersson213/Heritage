import SectionPage from "./SectionPage";
import schoolImage from "@assets/generated_images/Historic_schoolhouse_interior_692aefb7.png";
import peopleImage from "@assets/generated_images/Historical_community_portrait_collage_776f59fe.png";
import itemsImage from "@assets/generated_images/Historical_artifacts_collection_display_b8e0fda7.png";

const items = [
  {
    title: "One-Room Schoolhouse 1885-1925",
    description: "Photographs and records from the original one-room schoolhouse that served grades 1-8 for four decades.",
    imageUrl: schoolImage,
    category: "School",
    date: "1885-1925",
    link: "/school/1",
  },
  {
    title: "Class of 1950 Graduation",
    description: "Complete yearbook and ceremony photographs from the historic graduating class of the post-war era.",
    imageUrl: peopleImage,
    category: "School",
    date: "1950",
    link: "/school/2",
  },
  {
    title: "Historical School Textbooks Collection",
    description: "Preserved textbooks, slates, and educational materials used in local schools from 1880-1960.",
    imageUrl: itemsImage,
    category: "School",
    date: "1880-1960",
    link: "/school/3",
  },
  {
    title: "Teachers Through the Decades",
    description: "Biographical profiles and photographs of dedicated educators who shaped generations of students.",
    imageUrl: peopleImage,
    category: "School",
    date: "1890-1980",
    link: "/school/4",
  },
  {
    title: "School District Records 1900-1950",
    description: "Official attendance records, grade reports, and administrative documents from the early school system.",
    imageUrl: schoolImage,
    category: "School",
    date: "1900-1950",
    link: "/school/5",
  },
  {
    title: "Sports and Activities Archive",
    description: "Team photographs, trophies, and newspaper clippings documenting school athletics and extracurricular programs.",
    imageUrl: peopleImage,
    category: "School",
    date: "1920-1970",
    link: "/school/6",
  },
];

export default function Schools() {
  return (
    <SectionPage
      title="School Records & History"
      description="Educational heritage documenting students, teachers, and the evolution of learning in our community"
      heroImage={schoolImage}
      items={items}
    />
  );
}
