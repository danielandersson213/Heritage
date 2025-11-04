import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";
import { Link } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import type { Item } from "@shared/schema";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const categories = [
  "All",
  "Villages",
  "Cinema",
  "Firefighters",
  "Items",
  "Photographers",
  "News",
  "Stories",
  "School",
  "People",
  "Confirmands",
  "Emigrated",
  "Nicknames",
];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: results = [] } = useQuery<Item[]>({
    queryKey: ["/api/search", { q: searchQuery, category: selectedCategory === "All" ? undefined : selectedCategory }],
    enabled: searchQuery.length > 2,
  });

  const getCategoryPath = (category: string) => {
    const pathMap: Record<string, string> = {
      Villages: "villages",
      Confirmands: "confirmands",
      Emigrated: "emigrated",
      Nicknames: "nicknames",
      School: "school",
      Cinema: "cinema",
      Firefighters: "firefighters",
      Items: "items",
      Photographers: "photographers",
    };
    return pathMap[category] || "villages";
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] flex flex-col" data-testid="modal-search">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">Search Archives</DialogTitle>
        </DialogHeader>
        <div className="space-y-6 flex-1 overflow-hidden flex flex-col">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search historical records, people, places..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <div>
            <label className="mb-3 block text-sm font-medium">Filter by Category</label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "secondary"}
                  className="cursor-pointer"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`badge-filter-${category.toLowerCase()}`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
          
          {searchQuery.length > 2 && (
            <div className="flex-1 overflow-y-auto space-y-3">
              {results.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No results found for "{searchQuery}"
                </p>
              ) : (
                results.map((item) => (
                  <Link
                    key={item.id}
                    href={`/${getCategoryPath(item.category)}/${item.id}`}
                    onClick={onClose}
                  >
                    <div className="rounded-lg border p-4 hover-elevate cursor-pointer" data-testid={`search-result-${item.id}`}>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-semibold text-sm">{item.title}</h3>
                        <Badge variant="secondary" className="text-xs flex-shrink-0">
                          {item.category}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {item.description}
                      </p>
                      {item.date && (
                        <p className="text-xs text-muted-foreground mt-2">{item.date}</p>
                      )}
                    </div>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
