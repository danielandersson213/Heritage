import { useParams, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Calendar, MapPin, User, Package, Ruler, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface HistoricalItem {
  id: string;
  category: string;
  name: string;
  classification: string;
  subClassification?: string;
  period: string;
  yearManufactured?: number;
  condition: string;
  description: string;
  materials?: string[];
  dimensions?: {
    height?: string;
    width?: string;
    depth?: string;
    length?: string;
    diameter?: string;
    weight?: string;
    capacity?: string;
    thickness?: string;
    headWeight?: string;
    baseWidth?: string;
    skirtLength?: string;
    waist?: string;
    frameHeight?: string;
    frameWidth?: string;
  };
  maker?: string;
  origin?: string;
  provenance?: {
    previousOwner?: string;
    village?: string;
    acquisition?: string;
    donor?: string | null;
    acquisitionDate?: string;
  };
  culturalSignificance?: string;
  useHistory?: string;
  displayStatus?: string;
  location?: string;
  catalogDate?: string;
  cataloger?: string;
  imageFilename?: string | null;
}

export default function ItemDetail() {
  const params = useParams();
  const itemId = params.id;

  const { data: item, isLoading } = useQuery<HistoricalItem>({
    queryKey: ["/api/items", itemId],
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          <div className="h-10 w-32 bg-muted animate-pulse rounded" />
          <div className="h-12 w-96 bg-muted animate-pulse rounded" />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="h-96 bg-muted animate-pulse rounded" />
            <div className="space-y-4">
              <div className="h-32 bg-muted animate-pulse rounded" />
              <div className="h-32 bg-muted animate-pulse rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="p-8 text-center">
          <p className="text-muted-foreground">Item not found</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/items">
        <Button variant="ghost" className="mb-6" data-testid="button-back">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Collection
        </Button>
      </Link>

      <div className="mb-6">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
          <div>
            <Badge variant="outline" className="font-mono mb-2" data-testid="badge-item-id">
              {item.id}
            </Badge>
            <h1 className="font-serif text-4xl font-bold" data-testid="text-item-name">
              {item.name}
            </h1>
            <div className="flex gap-2 mt-3 flex-wrap">
              <Badge variant="secondary">{item.category}</Badge>
              <Badge variant="outline">{item.period}</Badge>
              {item.yearManufactured && (
                <Badge variant="outline">{item.yearManufactured}</Badge>
              )}
              <Badge variant="outline">{item.condition} Condition</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5" />
                Description
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                {item.description}
              </p>
            </CardContent>
          </Card>

          {item.culturalSignificance && (
            <Card>
              <CardHeader>
                <CardTitle>Cultural Significance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.culturalSignificance}
                </p>
              </CardContent>
            </Card>
          )}

          {item.useHistory && (
            <Card>
              <CardHeader>
                <CardTitle>History of Use</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.useHistory}
                </p>
              </CardContent>
            </Card>
          )}

          {item.provenance && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Provenance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {item.provenance.previousOwner && (
                  <div>
                    <div className="text-sm font-medium">Previous Owner</div>
                    <div className="text-muted-foreground">{item.provenance.previousOwner}</div>
                  </div>
                )}
                {item.provenance.village && (
                  <div>
                    <div className="text-sm font-medium">Village</div>
                    <div className="text-muted-foreground">{item.provenance.village}</div>
                  </div>
                )}
                {item.provenance.acquisition && (
                  <div>
                    <div className="text-sm font-medium">How Acquired</div>
                    <div className="text-muted-foreground">{item.provenance.acquisition}</div>
                  </div>
                )}
                {item.provenance.donor && (
                  <div>
                    <div className="text-sm font-medium">Donor</div>
                    <div className="text-muted-foreground">{item.provenance.donor}</div>
                  </div>
                )}
                {item.provenance.acquisitionDate && (
                  <div>
                    <div className="text-sm font-medium">Acquisition Date</div>
                    <div className="text-muted-foreground">{item.provenance.acquisitionDate}</div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Classification
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-sm font-medium">Category</div>
                <div className="text-muted-foreground">{item.category}</div>
              </div>
              <Separator />
              <div>
                <div className="text-sm font-medium">Classification</div>
                <div className="text-muted-foreground">{item.classification}</div>
              </div>
              {item.subClassification && (
                <>
                  <Separator />
                  <div>
                    <div className="text-sm font-medium">Sub-classification</div>
                    <div className="text-muted-foreground">{item.subClassification}</div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {item.materials && item.materials.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Materials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {item.materials.map((material, index) => (
                    <Badge key={index} variant="outline">
                      {material}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {item.dimensions && Object.keys(item.dimensions).length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Ruler className="h-5 w-5" />
                  Dimensions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {Object.entries(item.dimensions).map(([key, value]) => (
                  <div key={key} className="flex justify-between">
                    <span className="text-sm text-muted-foreground capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    <span className="text-sm font-medium">{value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {(item.maker || item.origin) && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Origin
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {item.maker && (
                  <div>
                    <div className="text-sm font-medium">Maker</div>
                    <div className="text-muted-foreground">{item.maker}</div>
                  </div>
                )}
                {item.origin && (
                  <div>
                    <div className="text-sm font-medium">Place of Origin</div>
                    <div className="text-muted-foreground">{item.origin}</div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Collection Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {item.displayStatus && (
                <div>
                  <div className="text-sm font-medium">Display Status</div>
                  <div className="text-muted-foreground">{item.displayStatus}</div>
                </div>
              )}
              {item.location && (
                <>
                  <Separator />
                  <div>
                    <div className="text-sm font-medium">Location</div>
                    <div className="text-muted-foreground">{item.location}</div>
                  </div>
                </>
              )}
              {item.catalogDate && (
                <>
                  <Separator />
                  <div>
                    <div className="text-sm font-medium">Cataloged</div>
                    <div className="text-muted-foreground">{item.catalogDate}</div>
                  </div>
                </>
              )}
              {item.cataloger && (
                <>
                  <Separator />
                  <div>
                    <div className="text-sm font-medium">Cataloger</div>
                    <div className="text-muted-foreground">{item.cataloger}</div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
