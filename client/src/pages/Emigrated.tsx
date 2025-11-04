import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface EmigratedPerson {
  id: string;
  yearEmigrated: number;
  firstName: string;
  lastName: string;
  birthYear: number;
  age: number;
  workTitle: string;
  village: string;
  note: string;
}

export default function Emigrated() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: emigrated, isLoading } = useQuery<EmigratedPerson[]>({
    queryKey: ["/api/emigrated"],
  });

  const filteredEmigrated = emigrated?.filter((person) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      person.firstName.toLowerCase().includes(searchLower) ||
      person.lastName.toLowerCase().includes(searchLower) ||
      person.workTitle.toLowerCase().includes(searchLower) ||
      person.village.toLowerCase().includes(searchLower) ||
      person.note.toLowerCase().includes(searchLower) ||
      person.yearEmigrated.toString().includes(searchLower)
    );
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-4">
          <div className="h-8 w-64 bg-muted animate-pulse rounded" />
          <div className="h-12 w-full bg-muted animate-pulse rounded" />
          <div className="grid gap-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="h-32 bg-muted animate-pulse rounded" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="font-serif text-4xl font-bold mb-2" data-testid="text-page-title">
          Emigrated
        </h1>
        <p className="text-muted-foreground text-lg">
          Records of community members who emigrated to America and other countries
        </p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by name, year, occupation, village, or destination..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-emigrated"
          />
        </div>
      </div>

      <div className="mb-4 text-sm text-muted-foreground" data-testid="text-results-count">
        Showing {filteredEmigrated?.length || 0} of {emigrated?.length || 0} records
      </div>

      <div className="grid gap-4">
        {filteredEmigrated?.map((person) => (
          <Card
            key={person.id}
            className="p-4 hover-elevate"
            data-testid={`card-emigrated-${person.id}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-1">
                <Badge variant="outline" className="font-mono" data-testid={`badge-year-${person.id}`}>
                  {person.yearEmigrated}
                </Badge>
              </div>

              <div className="md:col-span-3">
                <div className="font-semibold" data-testid={`text-name-${person.id}`}>
                  {person.firstName} {person.lastName}
                </div>
                <div className="text-sm text-muted-foreground">
                  Born {person.birthYear} (age {person.age})
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="text-sm font-medium">{person.workTitle}</div>
                <div className="text-xs text-muted-foreground">{person.village}</div>
              </div>

              <div className="md:col-span-6">
                <p className="text-sm" data-testid={`text-note-${person.id}`}>
                  {person.note}
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredEmigrated?.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground" data-testid="text-no-results">
            No emigration records found matching your search.
          </p>
        </Card>
      )}
    </div>
  );
}
