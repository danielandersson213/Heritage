import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, FileText } from "lucide-react";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import cover2024 from "@assets/generated_images/2024_booklet_cover_vintage_b6efa918.png";
import cover2023 from "@assets/generated_images/2023_booklet_cover_classic_b16f94ff.png";
import cover2022 from "@assets/generated_images/2022_booklet_cover_heritage_50954f9f.png";
import cover2021 from "@assets/generated_images/2021_booklet_cover_antique_2950ffa1.png";
import cover2020 from "@assets/generated_images/2020_booklet_cover_traditional_2eb7cef7.png";
import cover2019 from "@assets/generated_images/2019_booklet_cover_vintage_c2bba19e.png";

interface Article {
  id: string;
  title: string;
  author: string;
  keywords: string[];
  pageStart: number;
  pageCount: number;
  summary: string;
}

interface Booklet {
  id: string;
  year: number;
  title: string;
  coverImage: string | null;
  description: string;
  articles: Article[];
  matchCount?: number;
}

interface BookletsData {
  booklets: Booklet[];
}

export default function Booklets() {
  const [search, setSearch] = useState("");
  
  const { data, isLoading } = useQuery<BookletsData>({
    queryKey: search ? ["/api/booklets", { search }] : ["/api/booklets"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading booklets...</div>
      </div>
    );
  }

  const booklets = data?.booklets || [];
  const sortedBooklets = [...booklets].sort((a, b) => b.year - a.year);

  const coverImages: Record<string, string> = {
    "2024_booklet_cover_vintage_b6efa918.png": cover2024,
    "2023_booklet_cover_classic_b16f94ff.png": cover2023,
    "2022_booklet_cover_heritage_50954f9f.png": cover2022,
    "2021_booklet_cover_antique_2950ffa1.png": cover2021,
    "2020_booklet_cover_traditional_2eb7cef7.png": cover2020,
    "2019_booklet_cover_vintage_c2bba19e.png": cover2019,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-muted/30 border-b">
        <div className="container mx-auto px-6 py-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl font-bold">
              Annual Booklets
            </h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl mb-6">
            Our annual historical review booklets, published each year with articles exploring
            various aspects of community heritage, family histories, and local traditions.
          </p>
          
          <div className="max-w-md">
            <Input
              type="search"
              placeholder="Search articles by title, author, or keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-background"
              data-testid="input-search-booklets"
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        {search && (
          <p className="text-muted-foreground mb-6">
            {booklets.length === 0 ? (
              "No booklets found matching your search"
            ) : (
              <>
                Found {booklets.reduce((acc, b) => acc + (b.matchCount || b.articles.length), 0)} 
                {" "}matching article{booklets.reduce((acc, b) => acc + (b.matchCount || b.articles.length), 0) === 1 ? '' : 's'} 
                {" "}in {booklets.length} booklet{booklets.length === 1 ? '' : 's'}
              </>
            )}
          </p>
        )}

        {!search && (
          <p className="text-muted-foreground mb-8">
            Showing {sortedBooklets.length} booklet{sortedBooklets.length === 1 ? '' : 's'}
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedBooklets.map((booklet) => {
            const coverImageSrc = booklet.coverImage && coverImages[booklet.coverImage];
            
            return (
              <Link key={booklet.id} href={`/booklets/${booklet.id}`}>
                <Card className="h-full hover-elevate cursor-pointer overflow-hidden" data-testid={`card-booklet-${booklet.id}`}>
                  {coverImageSrc && (
                    <div className="aspect-[3/4] w-full overflow-hidden bg-muted">
                      <img 
                        src={coverImageSrc} 
                        alt={`Cover of ${booklet.title}`}
                        className="w-full h-full object-cover"
                        data-testid={`img-cover-${booklet.id}`}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <Badge variant="outline" data-testid={`text-year-${booklet.id}`}>
                            {booklet.year}
                          </Badge>
                        </div>
                        <CardTitle className="font-serif text-xl" data-testid={`text-title-${booklet.id}`}>
                          {booklet.title}
                        </CardTitle>
                      </div>
                    </div>
                    <CardDescription>
                      {booklet.description}
                    </CardDescription>
                  </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <FileText className="h-4 w-4" />
                    <span>
                      {search && booklet.matchCount ? (
                        <>
                          {booklet.matchCount} matching article{booklet.matchCount !== 1 ? 's' : ''}
                          {" "}of {booklet.articles.length} total
                        </>
                      ) : (
                        <>
                          {booklet.articles.length} article{booklet.articles.length !== 1 ? 's' : ''}
                        </>
                      )}
                    </span>
                  </div>
                  
                  {search && booklet.matchCount && booklet.matchCount > 0 ? (
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-muted-foreground">Matching articles:</div>
                      <div className="space-y-1">
                        {booklet.articles.slice(0, 3).map((article) => (
                          <div key={article.id} className="text-sm">
                            <div className="font-medium">{article.title}</div>
                            <div className="text-xs text-muted-foreground">by {article.author}</div>
                          </div>
                        ))}
                        {booklet.articles.length > 3 && (
                          <div className="text-xs text-muted-foreground">
                            +{booklet.articles.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  ) : !search && (
                    <div className="space-y-1">
                      <div className="text-xs font-medium text-muted-foreground mb-2">Recent articles:</div>
                      {booklet.articles.slice(0, 2).map((article) => (
                        <div key={article.id} className="text-sm text-muted-foreground">
                          • {article.title}
                        </div>
                      ))}
                      {booklet.articles.length > 2 && (
                        <div className="text-xs text-muted-foreground">
                          +{booklet.articles.length - 2} more
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
