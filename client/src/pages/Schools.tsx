import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, Calendar, Users } from "lucide-react";
import { Link } from "wouter";
import schoolImage from "@assets/generated_images/Historic_schoolhouse_interior_692aefb7.png";

interface School {
  id: string;
  name: string;
  location: string;
  founded: number;
  closed: number | null;
  type: string;
  description: string;
  teachers: any[];
}

interface SchoolsData {
  schools: School[];
}

export default function Schools() {
  const { data, isLoading } = useQuery<SchoolsData>({
    queryKey: ["/api/schools"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading schools...</div>
      </div>
    );
  }

  const schools = data?.schools || [];

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${schoolImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">
            Schools & Education
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Educational institutions that have shaped generations of community members
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <p className="text-muted-foreground mb-8">
          Showing {schools.length} {schools.length === 1 ? 'school' : 'schools'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <Link key={school.id} href={`/schools/${school.id}`}>
              <Card className="h-full hover-elevate cursor-pointer" data-testid={`card-school-${school.id}`}>
                <CardHeader>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="font-serif text-xl mb-2" data-testid={`text-school-name-${school.id}`}>
                        {school.name}
                      </CardTitle>
                      <Badge variant="secondary">{school.type}</Badge>
                    </div>
                  </div>
                  <CardDescription className="space-y-2">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3" />
                      <span>{school.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      <span>
                        Founded {school.founded}
                        {school.closed && ` - Closed ${school.closed}`}
                      </span>
                    </div>
                    {school.teachers.length > 0 && (
                      <div className="flex items-center gap-2">
                        <Users className="h-3 w-3" />
                        <span>{school.teachers.length} teacher{school.teachers.length !== 1 ? 's' : ''} recorded</span>
                      </div>
                    )}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3">
                    {school.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
