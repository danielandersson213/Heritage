import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, Calendar, ArrowLeft, FileText, User, Hash, BookMarked } from "lucide-react";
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
}

export default function BookletDetail() {
  const [, params] = useRoute("/booklets/:id");
  const bookletId = params?.id;
  const [search, setSearch] = useState("");

  const { data: booklet, isLoading } = useQuery<Booklet>({
    queryKey: ["/api/booklets", bookletId],
    enabled: !!bookletId,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading booklet details...</div>
      </div>
    );
  }

  if (!booklet) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Booklet Not Found</h1>
          <Link href="/booklets">
            <Button variant="outline">Back to Booklets</Button>
          </Link>
        </div>
      </div>
    );
  }

  const filteredArticles = search
    ? booklet.articles.filter((article) => {
        const searchLower = search.toLowerCase();
        return (
          article.title.toLowerCase().includes(searchLower) ||
          article.author.toLowerCase().includes(searchLower) ||
          article.keywords.some((kw) => kw.toLowerCase().includes(searchLower)) ||
          article.summary.toLowerCase().includes(searchLower)
        );
      })
    : booklet.articles;

  const coverImages: Record<string, string> = {
    "2024_booklet_cover_vintage_b6efa918.png": cover2024,
    "2023_booklet_cover_classic_b16f94ff.png": cover2023,
    "2022_booklet_cover_heritage_50954f9f.png": cover2022,
    "2021_booklet_cover_antique_2950ffa1.png": cover2021,
    "2020_booklet_cover_traditional_2eb7cef7.png": cover2020,
    "2019_booklet_cover_vintage_c2bba19e.png": cover2019,
  };

  const coverImageSrc = booklet.coverImage && coverImages[booklet.coverImage];

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-6 py-8">
        <Link href="/booklets">
          <Button variant="ghost" className="mb-6" data-testid="button-back-to-booklets">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Booklets
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <BookOpen className="h-8 w-8 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <Badge variant="outline" data-testid="text-booklet-year">
                        {booklet.year}
                      </Badge>
                    </div>
                    <CardTitle className="font-serif text-3xl md:text-4xl mb-2" data-testid="text-booklet-title">
                      {booklet.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {booklet.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <FileText className="h-4 w-4" />
                  <span>
                    {booklet.articles.length} article{booklet.articles.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Articles</CardTitle>
                <CardDescription>
                  Search and explore the articles in this booklet
                </CardDescription>
                <div className="pt-4">
                  <Input
                    type="search"
                    placeholder="Search by title, author, keywords..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    data-testid="input-search-articles"
                  />
                </div>
              </CardHeader>
              <CardContent>
                {search && (
                  <p className="text-sm text-muted-foreground mb-4">
                    {filteredArticles.length === 0
                      ? "No articles found matching your search"
                      : `Showing ${filteredArticles.length} of ${booklet.articles.length} article${booklet.articles.length === 1 ? '' : 's'}`}
                  </p>
                )}

                <div className="space-y-4">
                  {filteredArticles.map((article, index) => (
                    <div key={article.id}>
                      {index > 0 && <Separator className="my-4" />}
                      <div className="space-y-3" data-testid={`article-${article.id}`}>
                        <div>
                          <h3 className="font-serif text-xl font-semibold mb-1" data-testid={`text-article-title-${article.id}`}>
                            {article.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <User className="h-3 w-3" />
                            <span data-testid={`text-article-author-${article.id}`}>
                              {article.author}
                            </span>
                          </div>
                        </div>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {article.summary}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {article.keywords.map((keyword) => (
                            <Badge key={keyword} variant="secondary" className="text-xs">
                              {keyword}
                            </Badge>
                          ))}
                        </div>

                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <BookMarked className="h-3 w-3" />
                            <span>Page {article.pageStart}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Hash className="h-3 w-3" />
                            <span>{article.pageCount} page{article.pageCount !== 1 ? 's' : ''}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            {coverImageSrc && (
              <Card className="overflow-hidden">
                <div className="aspect-[3/4] w-full bg-muted">
                  <img 
                    src={coverImageSrc} 
                    alt={`Cover of ${booklet.title}`}
                    className="w-full h-full object-cover"
                    data-testid="img-booklet-cover"
                  />
                </div>
              </Card>
            )}
            
            <Card>
              <CardHeader>
                <CardTitle>Booklet Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-sm font-medium mb-1">Publication Year</div>
                  <div className="text-sm text-muted-foreground">{booklet.year}</div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Total Articles</div>
                  <div className="text-sm text-muted-foreground">
                    {booklet.articles.length}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-1">Total Pages</div>
                  <div className="text-sm text-muted-foreground">
                    {booklet.articles.reduce((acc, article) => 
                      Math.max(acc, article.pageStart + article.pageCount - 1), 0
                    )} pages
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium mb-2">Contributors</div>
                  <div className="space-y-1">
                    {Array.from(new Set(booklet.articles.map(a => a.author))).map((author) => (
                      <div key={author} className="text-sm text-muted-foreground">
                        • {author}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>All Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set(booklet.articles.flatMap(a => a.keywords))).sort().map((keyword) => (
                    <Badge key={keyword} variant="outline" className="text-xs">
                      {keyword}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
