import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GraduationCap, MapPin, Calendar, ArrowLeft, User, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Person {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  deathDate: string | null;
  occupation: string | null;
  photo: string | null;
}

interface Teacher {
  personId: string;
  yearsActive: string;
  subjects: string[];
  personDetails: Person | null;
}

interface School {
  id: string;
  name: string;
  location: string;
  founded: number;
  closed: number | null;
  type: string;
  description: string;
  history: string;
  teachers: Teacher[];
}

export default function SchoolDetail() {
  const [, params] = useRoute("/schools/:id");
  const schoolId = params?.id;

  const { data: school, isLoading } = useQuery<School>({
    queryKey: ["/api/schools", schoolId],
    enabled: !!schoolId,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading school details...</div>
      </div>
    );
  }

  if (!school) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">School Not Found</h1>
          <Link href="/school">
            <Button variant="outline">Back to Schools</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getYearFromDate = (date: string | null) => {
    if (!date) return null;
    return new Date(date).getFullYear();
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <Link href="/school">
          <Button variant="ghost" className="mb-6" data-testid="button-back-to-schools">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Schools
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-serif text-4xl mb-2" data-testid="text-school-name">
                      {school.name}
                    </CardTitle>
                    <CardDescription className="text-lg">
                      {school.type}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                    <div>
                      <div className="font-medium">Location</div>
                      <div className="text-sm text-muted-foreground">
                        {school.location}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                    <div>
                      <div className="font-medium">
                        {school.closed ? 'Years Active' : 'Founded'}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {school.founded}
                        {school.closed ? ` - ${school.closed}` : ' - Present'}
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-2">About</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {school.description}
                  </p>
                </div>

                {school.history && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="font-semibold mb-2">History</h3>
                      <p className="text-muted-foreground leading-relaxed" data-testid="text-school-history">
                        {school.history}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {school.teachers && school.teachers.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    Teachers
                  </CardTitle>
                  <CardDescription>
                    {school.teachers.length} teacher{school.teachers.length !== 1 ? 's' : ''} recorded
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {school.teachers.map((teacher, index) => {
                      const person = teacher.personDetails;
                      if (!person) return null;

                      return (
                        <Link key={index} href={`/people/${person.id}`}>
                          <Card className="hover-elevate cursor-pointer" data-testid={`card-teacher-${person.id}`}>
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                                  <User className="h-8 w-8 text-muted-foreground" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold mb-1" data-testid={`text-teacher-name-${person.id}`}>
                                    {person.firstName} {person.lastName}
                                  </h4>
                                  <Badge variant="secondary" className="mb-2 text-xs">
                                    {teacher.yearsActive}
                                  </Badge>
                                  {teacher.subjects && teacher.subjects.length > 0 && (
                                    <div className="text-xs text-muted-foreground">
                                      {teacher.subjects.join(', ')}
                                    </div>
                                  )}
                                  {person.birthDate && (
                                    <div className="text-xs text-muted-foreground mt-1">
                                      {getYearFromDate(person.birthDate)}
                                      {person.deathDate && ` - ${getYearFromDate(person.deathDate)}`}
                                    </div>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium mb-1">Type</div>
                  <Badge variant="outline">{school.type}</Badge>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Location</div>
                  <div className="text-sm text-muted-foreground">{school.location}</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Founded</div>
                  <div className="text-sm text-muted-foreground">{school.founded}</div>
                </div>
                {school.closed && (
                  <>
                    <Separator />
                    <div>
                      <div className="text-sm font-medium mb-1">Closed</div>
                      <div className="text-sm text-muted-foreground">{school.closed}</div>
                    </div>
                  </>
                )}
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Teachers Recorded</div>
                  <div className="text-sm text-muted-foreground">
                    {school.teachers.length}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
