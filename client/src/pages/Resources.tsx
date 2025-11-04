import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, Database, Archive, Globe } from "lucide-react";

interface ResourceLink {
  title: string;
  description: string;
  url: string;
  category: string;
  icon: React.ReactNode;
}

const resources: ResourceLink[] = [
  {
    title: "National Archives",
    description: "Access national historical records, census data, and genealogical resources.",
    url: "https://www.archives.gov",
    category: "Government Archives",
    icon: <Archive className="h-6 w-6" />,
  },
  {
    title: "FamilySearch",
    description: "Free genealogy and family history records from around the world.",
    url: "https://www.familysearch.org",
    category: "Genealogy",
    icon: <Database className="h-6 w-6" />,
  },
  {
    title: "Local Library Digital Collections",
    description: "Regional historical documents, photographs, and newspaper archives.",
    url: "#",
    category: "Local Resources",
    icon: <BookOpen className="h-6 w-6" />,
  },
  {
    title: "State Historical Society",
    description: "Comprehensive state-level historical records and research materials.",
    url: "#",
    category: "State Archives",
    icon: <Archive className="h-6 w-6" />,
  },
  {
    title: "Immigration Records Database",
    description: "Search passenger lists, naturalization records, and border crossings.",
    url: "#",
    category: "Immigration",
    icon: <Globe className="h-6 w-6" />,
  },
  {
    title: "Newspaper Archive Project",
    description: "Searchable historical newspaper database spanning 150 years.",
    url: "#",
    category: "Newspapers",
    icon: <BookOpen className="h-6 w-6" />,
  },
  {
    title: "Cemetery Records Database",
    description: "Find grave locations, burial records, and cemetery plot maps.",
    url: "#",
    category: "Cemetery Records",
    icon: <Database className="h-6 w-6" />,
  },
  {
    title: "World Heritage Sites",
    description: "UNESCO heritage sites and international preservation efforts.",
    url: "https://whc.unesco.org",
    category: "International",
    icon: <Globe className="h-6 w-6" />,
  },
];

const categories = Array.from(new Set(resources.map(r => r.category)));

export default function Resources() {
  return (
    <div>
      <div className="border-b bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl" data-testid="text-resources-title">
            External Resources
          </h1>
          <p className="max-w-3xl text-lg text-muted-foreground" data-testid="text-resources-description">
            Curated links to archives, databases, and organizations for historical research and genealogical exploration
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="mb-6 font-serif text-2xl font-bold" data-testid={`text-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
              {category}
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {resources
                .filter((resource) => resource.category === category)
                .map((resource, index) => (
                  <Card key={index} className="p-6 hover-elevate" data-testid={`card-resource-${resource.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    <div className="mb-4 flex items-start justify-between">
                      <div className="rounded-lg bg-primary/10 p-3 text-primary">
                        {resource.icon}
                      </div>
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <h3 className="mb-2 font-serif text-lg font-semibold" data-testid="text-resource-title">
                      {resource.title}
                    </h3>
                    <p className="mb-4 text-sm leading-relaxed text-muted-foreground" data-testid="text-resource-description">
                      {resource.description}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        console.log(`Navigating to: ${resource.url}`);
                        if (resource.url !== "#") {
                          window.open(resource.url, "_blank");
                        }
                      }}
                      data-testid="button-visit-resource"
                    >
                      Visit Resource
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </Button>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
