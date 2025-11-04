import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { User, Search } from "lucide-react";
import { useState, useMemo } from "react";
import { Link } from "wouter";
import heritageImage from "@assets/generated_images/Vintage_newspaper_front_page_f29c9d36.png";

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
}

interface PeopleData {
  people: Person[];
}

export default function People() {
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading } = useQuery<PeopleData>({
    queryKey: ["/api/people"],
  });

  const people = useMemo(() => {
    if (!data?.people) return [];
    
    if (!searchQuery) return data.people;
    
    const query = searchQuery.toLowerCase();
    return data.people.filter((person: Person) => {
      const fullName = `${person.firstName} ${person.lastName}`.toLowerCase();
      const birthName = person.birthName ? person.birthName.toLowerCase() : '';
      const occupation = person.occupation ? person.occupation.toLowerCase() : '';
      return fullName.includes(query) || birthName.includes(query) || occupation.includes(query);
    });
  }, [data, searchQuery]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading people register...</div>
      </div>
    );
  }

  const getYearFromDate = (date: string | null) => {
    if (!date) return null;
    return new Date(date).getFullYear();
  };

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${heritageImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">
            People Register
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Explore the lives and stories of community members throughout history
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, birth name, or occupation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search-people"
            />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Showing {people.length} {people.length === 1 ? 'person' : 'people'}
          </p>
        </div>

        {people.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No people found matching your search.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {people.map((person) => (
              <Link key={person.id} href={`/people/${person.id}`} data-testid={`link-person-${person.id}`}>
                <Card className="h-full hover-elevate cursor-pointer" data-testid={`card-person-${person.id}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-3">
                      <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <User className="h-6 w-6 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-xl font-bold mb-1" data-testid={`text-person-name-${person.id}`}>
                          {person.firstName} {person.lastName}
                        </h3>
                        {person.birthName && (
                          <p className="text-sm text-muted-foreground mb-2">
                            née {person.birthName}
                          </p>
                        )}
                        {person.occupation && (
                          <Badge variant="secondary" className="mb-3">
                            {person.occupation}
                          </Badge>
                        )}
                        <div className="text-sm text-muted-foreground space-y-1">
                          {person.birthDate && (
                            <div>
                              Born: {getYearFromDate(person.birthDate)}
                              {person.birthPlace && `, ${person.birthPlace}`}
                            </div>
                          )}
                          {person.deathDate && (
                            <div>
                              Died: {getYearFromDate(person.deathDate)}
                              {person.deathPlace && `, ${person.deathPlace}`}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
