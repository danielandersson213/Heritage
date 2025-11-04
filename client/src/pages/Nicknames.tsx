import SectionPage from "./SectionPage";
import peopleImage from "@assets/generated_images/Historical_community_portrait_collage_776f59fe.png";
import newsImage from "@assets/generated_images/Vintage_newspaper_front_page_f29c9d36.png";

const items = [
  {
    title: '"Big John" Anderson - The Village Blacksmith',
    description: "Profile of John Anderson, known throughout the region as 'Big John' for his towering stature and strength at the forge.",
    imageUrl: peopleImage,
    category: "Nicknames",
    date: "1890-1940",
    link: "/nicknames/1",
  },
  {
    title: '"Red" O\'Brien - The Firefighter Captain',
    description: "Captain Michael O'Brien earned his nickname for his distinctive red hair and fiery leadership of the volunteer fire brigade.",
    imageUrl: peopleImage,
    category: "Nicknames",
    date: "1920-1965",
    link: "/nicknames/2",
  },
  {
    title: '"Doc" Peterson - The Country Physician',
    description: "Dr. Erik Peterson, affectionately called 'Doc' by everyone in town, served the community for over 50 years.",
    imageUrl: peopleImage,
    category: "Nicknames",
    date: "1910-1960",
    link: "/nicknames/3",
  },
  {
    title: '"Whistling Pete" - The Town Postman',
    description: "Peter Carlson was known for whistling melodies during his mail route, bringing joy to every delivery.",
    imageUrl: newsImage,
    category: "Nicknames",
    date: "1935-1975",
    link: "/nicknames/4",
  },
  {
    title: '"Granny" Hansen - The Midwife',
    description: "Though not a grandmother to all, Martha Hansen delivered most of the town's babies and was beloved as 'Granny'.",
    imageUrl: peopleImage,
    category: "Nicknames",
    date: "1900-1945",
    link: "/nicknames/5",
  },
];

export default function Nicknames() {
  return (
    <SectionPage
      title="Historical Nicknames"
      description="Colorful monikers and the stories behind the memorable characters who shaped our community"
      heroImage={peopleImage}
      items={items}
    />
  );
}
