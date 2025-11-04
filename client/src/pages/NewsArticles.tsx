import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BookOpen, Calendar, Tag, Newspaper } from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import newsImage from "@assets/generated_images/Vintage_newspaper_front_page_f29c9d36.png";

interface Article {
  title: string;
  category: string;
  keywords: string[];
  date: string;
  magazine: string;
}

interface Book {
  id: string;
  title: string;
  description: string;
  yearRange: string;
  articles: Article[];
}

interface NewsArticlesData {
  books: Book[];
}

export default function NewsArticles() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const { data, isLoading } = useQuery<NewsArticlesData>({
    queryKey: ["/api/newsarticles"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading news articles...</div>
      </div>
    );
  }

  const books = data?.books || [];

  // Get all unique categories
  const allCategories = Array.from(
    new Set(
      books.flatMap(book => 
        book.articles.map(article => article.category)
      )
    )
  ).sort();

  // Filter books and articles based on search and category
  const filteredBooks = books.map(book => {
    const filteredArticles = book.articles.filter(article => {
      const matchesSearch = !searchQuery || 
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase())) ||
        article.magazine.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || article.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    return {
      ...book,
      articles: filteredArticles,
      hasResults: filteredArticles.length > 0
    };
  }).filter(book => book.hasResults);

  const totalArticles = filteredBooks.reduce((sum, book) => sum + book.articles.length, 0);

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${newsImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">
            News Articles Archive
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            Magazine and newspaper clippings organized by scrapbook collection
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search articles by title, keywords, or magazine..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
                data-testid="input-search-articles"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedCategory === null ? "default" : "outline"}
              className="cursor-pointer hover-elevate text-sm px-3 py-1"
              onClick={() => setSelectedCategory(null)}
              data-testid="badge-category-all"
            >
              All Categories
            </Badge>
            {allCategories.map((category) => (
              <Badge
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                className="cursor-pointer hover-elevate text-sm px-3 py-1"
                onClick={() => setSelectedCategory(category)}
                data-testid={`badge-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Badge>
            ))}
          </div>

          <p className="text-sm text-muted-foreground">
            Showing {totalArticles} article{totalArticles !== 1 ? 's' : ''} across {filteredBooks.length} scrapbook{filteredBooks.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filteredBooks.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Newspaper className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">
                No articles found matching your search.
              </p>
            </CardContent>
          </Card>
        ) : (
          <Accordion type="single" collapsible className="space-y-4" defaultValue={filteredBooks[0]?.id}>
            {filteredBooks.map((book) => (
              <AccordionItem key={book.id} value={book.id} className="border rounded-lg" data-testid={`accordion-book-${book.id}`}>
                <Card className="border-0">
                  <AccordionTrigger className="hover:no-underline px-6 py-4">
                    <div className="flex items-start gap-4 text-left w-full pr-4">
                      <BookOpen className="h-6 w-6 mt-1 text-muted-foreground flex-shrink-0" />
                      <div className="flex-1">
                        <h2 className="font-serif text-2xl font-bold mb-2" data-testid={`text-book-title-${book.id}`}>
                          {book.title}
                        </h2>
                        <p className="text-sm text-muted-foreground mb-2">
                          {book.description}
                        </p>
                        <div className="flex gap-2 items-center">
                          <Badge variant="secondary">{book.yearRange}</Badge>
                          <span className="text-sm text-muted-foreground">
                            {book.articles.length} article{book.articles.length !== 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="px-6 pb-4 space-y-4">
                      {book.articles.map((article, index) => (
                        <Card key={index} className="overflow-hidden" data-testid={`card-article-${book.id}-${index}`}>
                          <CardHeader>
                            <div className="flex items-start justify-between gap-4">
                              <CardTitle className="font-serif text-xl" data-testid={`text-article-title-${book.id}-${index}`}>
                                {article.title}
                              </CardTitle>
                              <Badge variant="outline">{article.category}</Badge>
                            </div>
                            <CardDescription className="flex flex-col gap-2">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-3 w-3" />
                                <span>
                                  {new Date(article.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Newspaper className="h-3 w-3" />
                                <span>{article.magazine}</span>
                              </div>
                            </CardDescription>
                          </CardHeader>
                          <CardContent>
                            <div className="flex items-start gap-2">
                              <Tag className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                              <div className="flex flex-wrap gap-1">
                                {article.keywords.map((keyword, kidx) => (
                                  <Badge key={kidx} variant="secondary" className="text-xs">
                                    {keyword}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </AccordionContent>
                </Card>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </div>
    </div>
  );
}
