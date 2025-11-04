import { Hero } from "@/components/Hero";
import { FeaturedCollections } from "@/components/FeaturedCollections";
import { SectionCard } from "@/components/SectionCard";
import heroImage from "@assets/generated_images/Historical_town_main_street_0a7bc711.png";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import cinemaImage from "@assets/generated_images/Vintage_cinema_theater_facade_5c4d6592.png";
import firefighterImage from "@assets/generated_images/Historic_firefighter_brigade_photo_3fa32e40.png";
import itemsImage from "@assets/generated_images/Historical_artifacts_collection_display_b8e0fda7.png";
import photographerImage from "@assets/generated_images/Vintage_photography_equipment_10fe4ea7.png";
import newsImage from "@assets/generated_images/Vintage_newspaper_front_page_f29c9d36.png";
import schoolImage from "@assets/generated_images/Historic_schoolhouse_interior_692aefb7.png";

const featuredCollections = [
  {
    title: "Historic Villages",
    description: "Explore the evolution of our local communities through photographs and documents",
    imageUrl: villageImage,
    link: "/villages",
    itemCount: 127,
  },
  {
    title: "Cinema Heritage",
    description: "A visual journey through our theatrical and cinema history",
    imageUrl: cinemaImage,
    link: "/cinema",
    itemCount: 89,
  },
  {
    title: "Firefighter Legacy",
    description: "Honoring those who protected our communities through the decades",
    imageUrl: firefighterImage,
    link: "/firefighters",
    itemCount: 64,
  },
];

const recentAdditions = [
  {
    title: "St. Mary's Church Restoration",
    description: "Photographs documenting the 1925 restoration of our historic church, including architectural details and community involvement.",
    imageUrl: villageImage,
    category: "Villages",
    date: "Added Dec 2024",
    link: "/villages/1",
  },
  {
    title: "Grand Cinema Opening Night",
    description: "Rare photographs from the 1932 opening of the Grand Cinema, featuring the art deco interior and first patrons.",
    imageUrl: cinemaImage,
    category: "Cinema",
    date: "Added Dec 2024",
    link: "/cinema/1",
  },
  {
    title: "Firefighter Equipment Collection",
    description: "Antique firefighting equipment from the early 1900s, including brass helmets, hand pumps, and historical uniforms.",
    imageUrl: itemsImage,
    category: "Historical Items",
    date: "Added Nov 2024",
    link: "/items/1",
  },
  {
    title: "Portrait Photographer's Studio",
    description: "Behind-the-scenes look at a local photographer's studio from the 1940s, showcasing vintage camera equipment.",
    imageUrl: photographerImage,
    category: "Photographers",
    date: "Added Nov 2024",
    link: "/photographers/1",
  },
];

export default function Home() {
  return (
    <div>
      <Hero
        title="Preserving Our Heritage"
        subtitle="Discover the rich history of our community through photographs, documents, and personal stories spanning generations"
        imageUrl={heroImage}
        ctaText="Explore Archives"
        onCtaClick={() => console.log("Explore clicked")}
      />
      
      <FeaturedCollections collections={featuredCollections} />

      <section className="bg-muted/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl" data-testid="text-recent-heading">
              Recent Additions
            </h2>
            <p className="mx-auto max-w-2xl text-muted-foreground" data-testid="text-recent-description">
              Newly digitized materials from our archive
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {recentAdditions.map((item, index) => (
              <SectionCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-6 font-serif text-3xl font-bold md:text-4xl" data-testid="text-mission-heading">
            Our Mission
          </h2>
          <p className="mb-4 text-lg leading-relaxed text-muted-foreground">
            The Historical Society is dedicated to collecting, preserving, and sharing the stories of our community. Through our digital archive, we make centuries of history accessible to researchers, students, and anyone curious about our shared heritage.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            From photographs of village life to personal stories, school records to cinema heritage, we strive to create a comprehensive record of our collective past for future generations.
          </p>
        </div>
      </section>
    </div>
  );
}
