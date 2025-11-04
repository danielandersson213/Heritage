import { SectionCard } from "@/components/SectionCard";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import { useState } from "react";

interface SectionPageProps {
  title: string;
  description: string;
  heroImage: string;
  items: Array<{
    title: string;
    description: string;
    imageUrl: string;
    category: string;
    date?: string;
    link: string;
  }>;
}

export default function SectionPage({
  title,
  description,
  heroImage,
  items,
}: SectionPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");

  const filters = ["All", "Pre-1900", "1900-1950", "1950-2000", "2000+"];

  return (
    <div>
      <div
        className="relative h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/70" />
        <div className="relative flex h-full items-center justify-center px-4">
          <div className="max-w-3xl text-center">
            <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl" data-testid="text-section-title">
              {title}
            </h1>
            <p className="text-lg text-white/90" data-testid="text-section-description">
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search this collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-section-search"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <Badge
                key={filter}
                variant={selectedFilter === filter ? "default" : "secondary"}
                className="cursor-pointer"
                onClick={() => setSelectedFilter(filter)}
                data-testid={`badge-filter-${filter.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {filter}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mb-4 text-sm text-muted-foreground" data-testid="text-item-count">
          Showing {items.length} items
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <SectionCard key={index} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
