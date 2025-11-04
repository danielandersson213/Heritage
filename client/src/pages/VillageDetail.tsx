import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Building2, Store, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import villageImage from "@assets/generated_images/Historic_village_with_church_625f78dc.png";
import type { VillageWithDetails } from "@shared/schema";

export default function VillageDetail() {
  const [, params] = useRoute("/villages/:id");
  const id = params?.id;

  const { data: village, isLoading } = useQuery<VillageWithDetails>({
    queryKey: [`/api/villages/${id}`],
    enabled: !!id,
  });

  if (isLoading || !village) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading village details...</div>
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
          <Link href="/villages">
            <Button variant="ghost" className="mb-4 text-white hover:text-white" data-testid="button-back-to-villages">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Villages
            </Button>
          </Link>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4" data-testid="text-village-name">
            {village.name}
          </h1>
          <div className="flex flex-wrap gap-3 mb-4">
            {village.established && (
              <Badge variant="secondary" className="text-base" data-testid="badge-established">
                Established {village.established}
              </Badge>
            )}
            {village.population && (
              <Badge variant="secondary" className="text-base" data-testid="badge-population">
                Population: {village.population}
              </Badge>
            )}
            {village.location && (
              <Badge variant="secondary" className="text-base" data-testid="badge-location">
                {village.location}
              </Badge>
            )}
          </div>
          <p className="text-xl text-white/90 max-w-3xl">
            {village.description}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="prose prose-lg max-w-none mb-12">
          <h2 className="font-serif text-3xl mb-4">History</h2>
          <p className="text-muted-foreground">{village.history}</p>
        </div>

        <Tabs defaultValue="buildings" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8" data-testid="tabs-village-content">
            <TabsTrigger value="buildings" data-testid="tab-buildings">
              <Building2 className="mr-2 h-4 w-4" />
              Buildings ({village.buildings.length})
            </TabsTrigger>
            <TabsTrigger value="businesses" data-testid="tab-businesses">
              <Store className="mr-2 h-4 w-4" />
              Businesses ({village.businesses.length})
            </TabsTrigger>
            <TabsTrigger value="people" data-testid="tab-people">
              <Users className="mr-2 h-4 w-4" />
              People ({village.residents.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="buildings" className="space-y-6">
            {village.buildings.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Building2 className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    No buildings documented yet for this village.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {village.buildings.map((building) => (
                  <Card key={building.id} className="overflow-hidden" data-testid={`card-building-${building.id}`}>
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url(${villageImage})` }}
                    />
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="font-serif text-xl" data-testid={`text-building-name-${building.id}`}>
                          {building.name}
                        </CardTitle>
                        <Badge variant="outline">{building.buildingType}</Badge>
                      </div>
                      <CardDescription>
                        {building.yearBuilt && `Built ${building.yearBuilt}`}
                        {building.yearBuilt && building.address && " • "}
                        {building.address}
                        {building.status && (
                          <>
                            <br />
                            Status: {building.status}
                          </>
                        )}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        {building.description}
                      </p>
                      <p className="text-sm">{building.history}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="businesses" className="space-y-6">
            {village.businesses.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Store className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    No businesses documented yet for this village.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {village.businesses.map((business) => (
                  <Card key={business.id} className="overflow-hidden" data-testid={`card-business-${business.id}`}>
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url(${villageImage})` }}
                    />
                    <CardHeader>
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="font-serif text-xl" data-testid={`text-business-name-${business.id}`}>
                          {business.name}
                        </CardTitle>
                        <Badge variant="outline">{business.businessType}</Badge>
                      </div>
                      <CardDescription>
                        {business.owner && `Owner: ${business.owner}`}
                        {business.owner && business.yearsActive && " • "}
                        {business.yearsActive && `Active ${business.yearsActive}`}
                        {business.location && (
                          <>
                            <br />
                            {business.location}
                          </>
                        )}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        {business.description}
                      </p>
                      <p className="text-sm">{business.history}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="people" className="space-y-6">
            {village.residents.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Users className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    No residents documented yet for this village.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {village.residents.map((resident) => (
                  <Card key={resident.id} className="overflow-hidden" data-testid={`card-resident-${resident.id}`}>
                    <div
                      className="h-48 bg-cover bg-center"
                      style={{ backgroundImage: `url(${villageImage})` }}
                    />
                    <CardHeader>
                      <CardTitle className="font-serif text-xl" data-testid={`text-resident-name-${resident.id}`}>
                        {resident.name}
                      </CardTitle>
                      {resident.nickname && (
                        <div className="flex gap-2">
                          <Badge variant="secondary">"{resident.nickname}"</Badge>
                        </div>
                      )}
                      <CardDescription>
                        {resident.occupation && `Occupation: ${resident.occupation}`}
                        {resident.occupation && resident.yearsResident && " • "}
                        {resident.yearsResident && `Resident ${resident.yearsResident}`}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        {resident.description}
                      </p>
                      <p className="text-sm">{resident.biography}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
