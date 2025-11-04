import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Flame, Clock, AlertTriangle, Package, Truck, Image as ImageIcon, Calendar } from "lucide-react";
import { format } from "date-fns";
import station1912 from "@assets/generated_images/1912_fire_station_photo_bbd7f484.png";
import truck1925 from "@assets/generated_images/1925_motorized_truck_photo_3dc53f81.png";
import training1950s from "@assets/generated_images/1950s_training_exercise_photo_5c767846.png";
import fleet2003 from "@assets/generated_images/2003_modern_fleet_photo_ca6cca2a.png";

interface HistoryRecord {
  year: number;
  description: string;
}

interface Incident {
  id: string;
  year: number;
  date: string;
  dateEnd: string | null;
  type: string;
  location: string;
  description: string;
  casualties: number;
}

interface Material {
  id: string;
  name: string;
  category: string;
  quantity: number;
  yearAcquired: number;
  description: string;
}

interface Vehicle {
  id: string;
  name: string;
  type: string;
  yearAcquired: number;
  specifications: Record<string, any>;
  status: string;
  photo: string;
}

interface Photo {
  id: string;
  title: string;
  year: number;
  description: string;
  filename: string;
}

interface FirefightersData {
  history: HistoryRecord[];
  incidents: Incident[];
  materials: Material[];
  vehicles: Vehicle[];
  photos: Photo[];
}

export default function Firefighters() {
  const { data, isLoading } = useQuery<FirefightersData>({
    queryKey: ["/api/firefighters"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading firefighters history...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">No data available</div>
      </div>
    );
  }

  const photoImages: Record<string, string> = {
    "1912_fire_station_photo_bbd7f484.png": station1912,
    "1925_motorized_truck_photo_3dc53f81.png": truck1925,
    "1950s_training_exercise_photo_5c767846.png": training1950s,
    "2003_modern_fleet_photo_ca6cca2a.png": fleet2003,
  };

  // Group incidents by year
  const incidentsByYear = data.incidents.reduce((acc, incident) => {
    if (!acc[incident.year]) {
      acc[incident.year] = [];
    }
    acc[incident.year].push(incident);
    return acc;
  }, {} as Record<number, Incident[]>);

  const sortedYears = Object.keys(incidentsByYear).map(Number).sort((a, b) => b - a);

  const getIncidentTypeColor = (type: string) => {
    switch (type) {
      case "Structure Fire": return "destructive";
      case "Forest Fire": return "default";
      case "Vehicle Fire": return "secondary";
      case "Rescue": return "outline";
      case "Hazmat": return "destructive";
      default: return "secondary";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Flame className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold">
              Firefighters
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Chronicling the history of our volunteer fire brigade from 1912 to present day,
            including historical milestones, incident records, equipment, and vehicles.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <Tabs defaultValue="history" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 gap-2">
            <TabsTrigger value="history" data-testid="tab-history">
              <Clock className="h-4 w-4 mr-2" />
              History
            </TabsTrigger>
            <TabsTrigger value="incidents" data-testid="tab-incidents">
              <AlertTriangle className="h-4 w-4 mr-2" />
              Incidents
            </TabsTrigger>
            <TabsTrigger value="materials" data-testid="tab-materials">
              <Package className="h-4 w-4 mr-2" />
              Materials
            </TabsTrigger>
            <TabsTrigger value="vehicles" data-testid="tab-vehicles">
              <Truck className="h-4 w-4 mr-2" />
              Vehicles
            </TabsTrigger>
            <TabsTrigger value="photos" data-testid="tab-photos">
              <ImageIcon className="h-4 w-4 mr-2" />
              Photos
            </TabsTrigger>
          </TabsList>

          <TabsContent value="history" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Historical Timeline (1912-1957)</CardTitle>
                <CardDescription>
                  Major milestones in the development of our fire brigade
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {data.history.map((record, index) => (
                    <div key={record.year} className="relative" data-testid={`history-${record.year}`}>
                      {index !== data.history.length - 1 && (
                        <div className="absolute left-[19px] top-[40px] bottom-[-24px] w-0.5 bg-border" />
                      )}
                      <div className="flex gap-4">
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Flame className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-center gap-3 mb-2">
                            <Badge variant="outline" className="font-semibold">
                              {record.year}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground leading-relaxed">
                            {record.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="incidents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Incident Records (1958-2003)</CardTitle>
                <CardDescription>
                  Documented emergency responses and fire incidents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {sortedYears.map((year) => (
                    <div key={year} data-testid={`incidents-year-${year}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <Calendar className="h-5 w-5 text-muted-foreground" />
                        <h3 className="font-serif text-xl font-semibold">{year}</h3>
                        <Badge variant="secondary">
                          {incidentsByYear[year].length} incident{incidentsByYear[year].length !== 1 ? 's' : ''}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-8">
                        {incidentsByYear[year].map((incident) => (
                          <Card key={incident.id} className="hover-elevate" data-testid={`incident-${incident.id}`}>
                            <CardHeader className="pb-3">
                              <div className="flex items-start justify-between gap-2 mb-2">
                                <Badge variant={getIncidentTypeColor(incident.type) as any}>
                                  {incident.type}
                                </Badge>
                                <span className="text-xs text-muted-foreground">
                                  {incident.dateEnd ? (
                                    <>
                                      {format(new Date(incident.date), "MMM d")} - {format(new Date(incident.dateEnd), "MMM d, yyyy")}
                                    </>
                                  ) : (
                                    format(new Date(incident.date), "MMM d, yyyy")
                                  )}
                                </span>
                              </div>
                              <CardTitle className="text-base">{incident.location}</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <p className="text-sm text-muted-foreground mb-2">
                                {incident.description}
                              </p>
                              {incident.casualties > 0 && (
                                <div className="flex items-center gap-2 text-xs text-destructive">
                                  <AlertTriangle className="h-3 w-3" />
                                  <span>{incident.casualties} casualt{incident.casualties === 1 ? 'y' : 'ies'}</span>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                      
                      {year !== sortedYears[sortedYears.length - 1] && (
                        <Separator className="mt-8" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="materials" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Equipment & Materials (2003)</CardTitle>
                <CardDescription>
                  Current inventory of firefighting equipment and materials
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {data.materials.map((material) => (
                    <Card key={material.id} className="hover-elevate" data-testid={`material-${material.id}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <Badge variant="secondary">{material.category}</Badge>
                          <span className="text-xs text-muted-foreground">
                            {material.yearAcquired}
                          </span>
                        </div>
                        <CardTitle className="text-lg">{material.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground mb-3">
                          {material.description}
                        </p>
                        <div className="flex items-center gap-2 text-sm">
                          <Package className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">Quantity: {material.quantity}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vehicles" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Fleet Vehicles (2003)</CardTitle>
                <CardDescription>
                  Current fleet of fire and rescue vehicles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {data.vehicles.map((vehicle) => (
                    <Card key={vehicle.id} className="hover-elevate" data-testid={`vehicle-${vehicle.id}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <Badge variant="outline">{vehicle.type}</Badge>
                          <Badge variant="secondary">{vehicle.status}</Badge>
                        </div>
                        <CardTitle className="text-xl">{vehicle.name}</CardTitle>
                        <CardDescription>Acquired {vehicle.yearAcquired}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="space-y-2">
                          {Object.entries(vehicle.specifications).map(([key, value]) => (
                            <div key={key} className="flex justify-between text-sm">
                              <span className="text-muted-foreground capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}:
                              </span>
                              <span className="font-medium">
                                {Array.isArray(value) ? value.length + ' items' : value}
                              </span>
                            </div>
                          ))}
                        </div>
                        
                        {vehicle.specifications.features && Array.isArray(vehicle.specifications.features) && (
                          <div>
                            <Separator className="my-3" />
                            <div className="text-sm">
                              <div className="font-medium mb-2">Features:</div>
                              <div className="flex flex-wrap gap-1">
                                {vehicle.specifications.features.map((feature: string) => (
                                  <Badge key={feature} variant="secondary" className="text-xs">
                                    {feature}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="photos" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.photos.map((photo) => {
                const photoSrc = photoImages[photo.filename];
                return (
                  <Card key={photo.id} className="overflow-hidden hover-elevate" data-testid={`photo-${photo.id}`}>
                    {photoSrc && (
                      <div className="aspect-[4/3] w-full bg-muted">
                        <img
                          src={photoSrc}
                          alt={photo.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline">{photo.year}</Badge>
                      </div>
                      <CardTitle className="font-serif text-xl">{photo.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {photo.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
