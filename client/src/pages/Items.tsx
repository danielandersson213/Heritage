import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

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
  displayStatus: string;
  imageFilename?: string | null;
}

export default function Items() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const { data: items, isLoading } = useQuery<HistoricalItem[]>({
    queryKey: ["/api/items"],
  });

  // Get unique categories
  const categories = Array.from(new Set(items?.map(item => item.category) || [])).sort();

  const filteredItems = items?.filter((item) => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      item.id?.toLowerCase().includes(searchLower) ||
      item.name?.toLowerCase().includes(searchLower) ||
      item.classification?.toLowerCase().includes(searchLower) ||
      item.description?.toLowerCase().includes(searchLower) ||
      item.category?.toLowerCase().includes(searchLower);
    
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-4">
          <div className="h-8 w-64 bg-muted animate-pulse rounded" />
          <div className="h-12 w-full bg-muted animate-pulse rounded" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-muted animate-pulse rounded" />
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
          Historical Items Collection
        </h1>
        <p className="text-muted-foreground text-lg">
          Thousands of artifacts preserving our community's material heritage
        </p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by ID number, name, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-search-items"
          />
        </div>
        <div className="sm:w-64">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger data-testid="select-category">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="mb-4 text-sm text-muted-foreground" data-testid="text-results-count">
        Showing {filteredItems?.length || 0} of {items?.length || 0} items
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems?.map((item) => (
          <Link key={item.id} href={`/items/${item.id}`} data-testid={`link-item-${item.id}`}>
            <Card className="h-full hover-elevate cursor-pointer" data-testid={`card-item-${item.id}`}>
              <CardHeader className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Badge variant="outline" className="font-mono mb-2" data-testid={`badge-id-${item.id}`}>
                      {item.id}
                    </Badge>
                    <h3 className="font-semibold text-lg leading-tight" data-testid={`text-name-${item.id}`}>
                      {item.name}
                    </h3>
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    {item.category}
                  </Badge>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {item.yearManufactured && (
                    <Badge variant="outline" className="text-xs">
                      {item.yearManufactured}
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-xs">
                    {item.condition}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {item.description}
                </p>
                <div className="mt-3 text-xs text-muted-foreground">
                  {item.classification}
                  {item.subClassification && ` • ${item.subClassification}`}
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredItems?.length === 0 && (
        <Card className="p-8 text-center">
          <p className="text-muted-foreground" data-testid="text-no-results">
            No items found matching your search criteria.
          </p>
        </Card>
      )}
    </div>
  );
}
