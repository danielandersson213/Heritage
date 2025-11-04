import { Link } from "wouter";
import { Card } from "@/components/ui/card";

interface Collection {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
  itemCount: number;
}

interface FeaturedCollectionsProps {
  collections: Collection[];
}

export function FeaturedCollections({ collections }: FeaturedCollectionsProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-bold md:text-4xl" data-testid="text-featured-heading">
            Featured Collections
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground" data-testid="text-featured-description">
            Explore our most popular archival collections showcasing the rich history of our community
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <Link key={collection.link} href={collection.link}>
              <Card className="group relative h-96 overflow-hidden hover-elevate cursor-pointer" data-testid={`card-collection-${collection.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${collection.imageUrl})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <h3 className="mb-2 font-serif text-2xl font-bold" data-testid="text-collection-title">
                    {collection.title}
                  </h3>
                  <p className="mb-2 text-sm text-white/90" data-testid="text-collection-description">
                    {collection.description}
                  </p>
                  <p className="text-xs text-white/70" data-testid="text-collection-count">
                    {collection.itemCount} items
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
