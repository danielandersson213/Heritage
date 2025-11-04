import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import type { Village } from "@shared/schema";

export default function Villages() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data: villages = [], isLoading } = useQuery<Village[]>({
    queryKey: ["/api/villages"],
  });

  const filteredVillages = villages.filter(village =>
    village.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    village.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading villages...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${villageImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">
            Historic Villages
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Explore 67 historic villages, each with unique stories of buildings, businesses, and the people who called them home
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search villages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-villages"
            />
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Showing {filteredVillages.length} of {villages.length} villages
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVillages.map((village) => (
            <Link key={village.id} href={`/villages/${village.id}`}>
              <Card className="overflow-hidden hover-elevate h-full" data-testid={`card-village-${village.id}`}>
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${villageImage})` }}
                />
                <CardHeader>
                  <CardTitle className="font-serif text-2xl" data-testid={`text-village-name-${village.id}`}>
                    {village.name}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {village.established && `Established ${village.established}`}
                    {village.established && village.population && " • "}
                    {village.population && `Population: ${village.population}`}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-3">
                    {village.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filteredVillages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-muted-foreground">
              No villages found matching your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
