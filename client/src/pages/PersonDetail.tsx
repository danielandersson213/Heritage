import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { User, Calendar, MapPin, Heart, Users, Baby, ArrowLeft, Skull } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Person {
  id: string;
  firstName: string;
  lastName: string;
  birthName: string | null;
  birthDate: string | null;
  birthPlace: string | null;
  deathDate: string | null;
  deathPlace: string | null;
  occupation: string | null;
  photo: string | null;
  biography: string | null;
}

interface Marriage {
  spouse: string;
  spouseDetails: Person;
  marriageDate: string | null;
  marriagePlace: string | null;
  endDate: string | null;
  endReason: string | null;
  children: string[];
  childrenDetails: Person[];
  notes: string | null;
}

interface PersonDetail extends Person {
  parentsDetails: {
    father: Person | null;
    mother: Person | null;
  };
  siblingsDetails: Person[];
  marriagesDetails: Marriage[];
}

interface TimelineEvent {
  year: number;
  age: number | null;
  type: string;
  description: string;
  icon: any;
}

export default function PersonDetail() {
  const [, params] = useRoute("/people/:id");
  const personId = params?.id;

  const { data: person, isLoading } = useQuery<PersonDetail>({
    queryKey: ["/api/people", personId],
    enabled: !!personId,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading person details...</div>
      </div>
    );
  }

  if (!person) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Person Not Found</h1>
          <Link href="/people">
            <Button variant="outline">Back to People Register</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getYear = (date: string | null) => date ? new Date(date).getFullYear() : null;
  
  const formatDate = (date: string | null) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (birthDate: string | null, eventDate: string) => {
    if (!birthDate) return null;
    const birth = new Date(birthDate);
    const event = new Date(eventDate);
    return event.getFullYear() - birth.getFullYear();
  };

  // Build timeline events
  const buildTimeline = (): TimelineEvent[] => {
    const events: TimelineEvent[] = [];

    if (person.birthDate) {
      events.push({
        year: getYear(person.birthDate)!,
        age: 0,
        type: 'birth',
        description: `Born in ${person.birthPlace || 'unknown location'}`,
        icon: Baby
      });
    }

    // Parent births
    if (person.parentsDetails.father?.birthDate) {
      const fatherBirthYear = getYear(person.parentsDetails.father.birthDate)!;
      events.push({
        year: fatherBirthYear,
        age: person.birthDate ? calculateAge(person.birthDate, person.parentsDetails.father.birthDate) : null,
        type: 'parent-birth',
        description: `Father ${person.parentsDetails.father.firstName} ${person.parentsDetails.father.lastName} was born`,
        icon: User
      });
    }

    if (person.parentsDetails.mother?.birthDate) {
      const motherBirthYear = getYear(person.parentsDetails.mother.birthDate)!;
      events.push({
        year: motherBirthYear,
        age: person.birthDate ? calculateAge(person.birthDate, person.parentsDetails.mother.birthDate) : null,
        type: 'parent-birth',
        description: `Mother ${person.parentsDetails.mother.firstName} ${person.parentsDetails.mother.lastName} was born`,
        icon: User
      });
    }

    // Sibling births
    person.siblingsDetails.forEach((sibling: Person) => {
      if (sibling.birthDate) {
        events.push({
          year: getYear(sibling.birthDate)!,
          age: person.birthDate ? calculateAge(person.birthDate, sibling.birthDate) : null,
          type: 'sibling-birth',
          description: `Sibling ${sibling.firstName} ${sibling.lastName} was born`,
          icon: Users
        });
      }
    });

    // Marriages and children
    person.marriagesDetails.forEach((marriage: Marriage) => {
      if (marriage.marriageDate) {
        events.push({
          year: getYear(marriage.marriageDate)!,
          age: person.birthDate ? calculateAge(person.birthDate, marriage.marriageDate) : null,
          type: 'marriage',
          description: `Married ${marriage.spouseDetails.firstName} ${marriage.spouseDetails.lastName}`,
          icon: Heart
        });
      }

      marriage.childrenDetails.forEach((child: Person) => {
        if (child.birthDate) {
          events.push({
            year: getYear(child.birthDate)!,
            age: person.birthDate ? calculateAge(person.birthDate, child.birthDate) : null,
            type: 'child-birth',
            description: `Child ${child.firstName} ${child.lastName} was born`,
            icon: Baby
          });
        }
      });

      if (marriage.endDate && marriage.endReason) {
        events.push({
          year: getYear(marriage.endDate)!,
          age: person.birthDate ? calculateAge(person.birthDate, marriage.endDate) : null,
          type: 'marriage-end',
          description: `Marriage to ${marriage.spouseDetails.firstName} ended (${marriage.endReason})`,
          icon: Heart
        });
      }
    });

    if (person.deathDate) {
      events.push({
        year: getYear(person.deathDate)!,
        age: person.birthDate ? calculateAge(person.birthDate, person.deathDate) : null,
        type: 'death',
        description: `Died in ${person.deathPlace || 'unknown location'}`,
        icon: Skull
      });
    }

    return events.sort((a, b) => a.year - b.year);
  };

  const timeline = buildTimeline();

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <Link href="/people">
          <Button variant="ghost" className="mb-6" data-testid="button-back-to-people">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to People Register
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                    <User className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="font-serif text-4xl mb-2" data-testid="text-person-full-name">
                      {person.firstName} {person.lastName}
                    </CardTitle>
                    {person.birthName && (
                      <CardDescription className="text-lg">
                        née {person.birthName}
                      </CardDescription>
                    )}
                    {person.occupation && (
                      <Badge variant="secondary" className="mt-2">
                        {person.occupation}
                      </Badge>
                    )}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {person.birthDate && (
                    <div className="flex items-start gap-2">
                      <Calendar className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className="font-medium">Born</div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(person.birthDate)}
                        </div>
                      </div>
                    </div>
                  )}
                  {person.birthPlace && (
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className="font-medium">Birthplace</div>
                        <div className="text-sm text-muted-foreground">
                          {person.birthPlace}
                        </div>
                      </div>
                    </div>
                  )}
                  {person.deathDate && (
                    <div className="flex items-start gap-2">
                      <Skull className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className="font-medium">Died</div>
                        <div className="text-sm text-muted-foreground">
                          {formatDate(person.deathDate)}
                        </div>
                      </div>
                    </div>
                  )}
                  {person.deathPlace && (
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                      <div>
                        <div className="font-medium">Place of Death</div>
                        <div className="text-sm text-muted-foreground">
                          {person.deathPlace}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {person.biography && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="font-semibold mb-2">Biography</h3>
                      <p className="text-muted-foreground leading-relaxed" data-testid="text-biography">
                        {person.biography}
                      </p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {person.marriagesDetails && person.marriagesDetails.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Marriages & Family
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {person.marriagesDetails.map((marriage: Marriage, index: number) => (
                    <div key={index} className="space-y-4" data-testid={`marriage-${index}`}>
                      {index > 0 && <Separator />}
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          Marriage to{' '}
                          <Link href={`/people/${marriage.spouseDetails.id}`}>
                            <span className="text-primary hover:underline cursor-pointer">
                              {marriage.spouseDetails.firstName} {marriage.spouseDetails.lastName}
                            </span>
                          </Link>
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground mb-3">
                          {marriage.marriageDate && (
                            <div>Married: {formatDate(marriage.marriageDate)}</div>
                          )}
                          {marriage.marriagePlace && (
                            <div>Location: {marriage.marriagePlace}</div>
                          )}
                          {marriage.endDate && (
                            <div>Ended: {formatDate(marriage.endDate)} ({marriage.endReason})</div>
                          )}
                        </div>
                        {marriage.notes && (
                          <p className="text-sm text-muted-foreground italic mb-3">
                            {marriage.notes}
                          </p>
                        )}
                        {marriage.childrenDetails.length > 0 && (
                          <div>
                            <h4 className="font-medium mb-2">Children:</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {marriage.childrenDetails.map((child: Person) => (
                                <Link key={child.id} href={`/people/${child.id}`}>
                                  <div className="flex items-center gap-2 p-2 rounded hover-elevate cursor-pointer" data-testid={`child-${child.id}`}>
                                    <Baby className="h-4 w-4 text-muted-foreground" />
                                    <div className="flex-1">
                                      <div className="text-sm font-medium">
                                        {child.firstName} {child.lastName}
                                      </div>
                                      {child.birthDate && (
                                        <div className="text-xs text-muted-foreground">
                                          b. {getYear(child.birthDate)}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </Link>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Family
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(person.parentsDetails.father || person.parentsDetails.mother) && (
                  <div>
                    <h3 className="font-semibold mb-2">Parents</h3>
                    <div className="space-y-2">
                      {person.parentsDetails.father && (
                        <Link href={`/people/${person.parentsDetails.father.id}`}>
                          <div className="flex items-center gap-2 p-2 rounded hover-elevate cursor-pointer" data-testid="link-father">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">
                                {person.parentsDetails.father.firstName} {person.parentsDetails.father.lastName}
                              </div>
                              <div className="text-xs text-muted-foreground">Father</div>
                            </div>
                          </div>
                        </Link>
                      )}
                      {person.parentsDetails.mother && (
                        <Link href={`/people/${person.parentsDetails.mother.id}`}>
                          <div className="flex items-center gap-2 p-2 rounded hover-elevate cursor-pointer" data-testid="link-mother">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <div className="text-sm font-medium">
                                {person.parentsDetails.mother.firstName} {person.parentsDetails.mother.lastName}
                              </div>
                              <div className="text-xs text-muted-foreground">Mother</div>
                            </div>
                          </div>
                        </Link>
                      )}
                    </div>
                  </div>
                )}

                {person.siblingsDetails.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <h3 className="font-semibold mb-2">Siblings</h3>
                      <div className="space-y-2">
                        {person.siblingsDetails.map((sibling: Person) => (
                          <Link key={sibling.id} href={`/people/${sibling.id}`}>
                            <div className="flex items-center gap-2 p-2 rounded hover-elevate cursor-pointer" data-testid={`sibling-${sibling.id}`}>
                              <Users className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <div className="text-sm font-medium">
                                  {sibling.firstName} {sibling.lastName}
                                </div>
                                {sibling.birthDate && (
                                  <div className="text-xs text-muted-foreground">
                                    b. {getYear(sibling.birthDate)}
                                  </div>
                                )}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {timeline.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Life Events Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {timeline.map((event, index) => {
                      const EventIcon = event.icon;
                      return (
                        <div key={index} className="flex gap-3" data-testid={`timeline-event-${index}`}>
                          <div className="flex flex-col items-center">
                            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                              <EventIcon className="h-4 w-4 text-muted-foreground" />
                            </div>
                            {index < timeline.length - 1 && (
                              <div className="w-0.5 flex-1 bg-border mt-2" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="font-semibold">{event.year}</div>
                            {event.age !== null && (
                              <div className="text-xs text-muted-foreground">
                                Age {event.age}
                              </div>
                            )}
                            <div className="text-sm text-muted-foreground mt-1">
                              {event.description}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
