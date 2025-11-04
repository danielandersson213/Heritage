import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Film, Calendar, BarChart3, Camera, Clock, Users } from "lucide-react";
import { useState } from "react";
import cinemaImage from "@assets/generated_images/Historic_local_cinema_exterior_2e4b5c67.png";

interface MovieShowing {
  date: string;
  weekday: string;
  time: string;
  title: string;
  visitors: string;
  poster: string;
}

interface CinemaInfo {
  history: {
    title: string;
    content: string;
    established: string;
    closed: string;
    capacity: string;
    owner: string;
  };
  memories: Array<{
    author: string;
    year: string;
    text: string;
  }>;
  programs: Array<{
    month: string;
    movies: Array<{
      date: string;
      title: string;
    }>;
  }>;
  photos: Array<{
    title: string;
    description: string;
    year: string;
    imageUrl: string;
  }>;
  newsArticles: Array<{
    title: string;
    newspaper: string;
    date: string;
    excerpt: string;
  }>;
}

interface Statistics {
  visitorsByYear: Record<string, number>;
  visitorsByMonth: Record<string, number>;
  mostVisitedMovies: Array<{ title: string; visitors: number }>;
  leastVisitedMovies: Array<{ title: string; visitors: number }>;
  mostShownMovies: Array<{ title: string; count: number }>;
  totalShowings: number;
  totalVisitors: number;
}

export default function Cinema() {
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  const { data: years = [] } = useQuery<string[]>({
    queryKey: ["/api/cinema/years"],
  });

  const { data: showings = [] } = useQuery<MovieShowing[]>({
    queryKey: [`/api/cinema/showings/${selectedYear}`],
    enabled: !!selectedYear,
  });

  const { data: cinemaInfo } = useQuery<CinemaInfo>({
    queryKey: ["/api/cinema/info"],
  });

  const { data: statistics } = useQuery<Statistics>({
    queryKey: ["/api/cinema/statistics"],
  });

  // Set initial year when years are loaded
  if (years.length > 0 && !selectedYear) {
    setSelectedYear(years[0]);
  }

  const getSuccessStatus = (visitors: string) => {
    const count = parseInt(visitors);
    if (count > 75) return "successful";
    if (count < 10) return "failure";
    return "moderate";
  };

  return (
    <div className="min-h-screen bg-background">
      <div
        className="relative h-[400px] bg-cover bg-center"
        style={{ backgroundImage: `url(${cinemaImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative container mx-auto px-6 h-full flex flex-col justify-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-4">
            The Village Cinema
          </h1>
          <p className="text-xl text-white/90 max-w-3xl">
            A Journey Through Four Decades of Entertainment (1953-1995)
          </p>
          {cinemaInfo && (
            <div className="flex flex-wrap gap-3 mt-4">
              <Badge variant="secondary" className="text-base">
                {cinemaInfo.history.established} - {cinemaInfo.history.closed}
              </Badge>
              <Badge variant="secondary" className="text-base">
                {cinemaInfo.history.capacity}
              </Badge>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <Tabs defaultValue="showings" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8" data-testid="tabs-cinema">
            <TabsTrigger value="showings" data-testid="tab-showings">
              <Film className="mr-2 h-4 w-4" />
              Showings
            </TabsTrigger>
            <TabsTrigger value="programs" data-testid="tab-programs">
              <Calendar className="mr-2 h-4 w-4" />
              Programs
            </TabsTrigger>
            <TabsTrigger value="statistics" data-testid="tab-statistics">
              <BarChart3 className="mr-2 h-4 w-4" />
              Statistics
            </TabsTrigger>
            <TabsTrigger value="photos" data-testid="tab-photos">
              <Camera className="mr-2 h-4 w-4" />
              Photos & News
            </TabsTrigger>
            <TabsTrigger value="history" data-testid="tab-history">
              <Clock className="mr-2 h-4 w-4" />
              History & Memories
            </TabsTrigger>
          </TabsList>

          {/* Showings Tab */}
          <TabsContent value="showings" className="space-y-6">
            <div className="flex gap-2 flex-wrap mb-6">
              {years.map((year) => (
                <Badge
                  key={year}
                  variant={selectedYear === year ? "default" : "outline"}
                  className="cursor-pointer hover-elevate text-base px-4 py-2"
                  onClick={() => setSelectedYear(year)}
                  data-testid={`badge-year-${year}`}
                >
                  {year}
                </Badge>
              ))}
            </div>

            {selectedYear && (
              <div>
                <h2 className="font-serif text-3xl mb-6">{selectedYear} Showings</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {showings.map((showing, index) => {
                    const status = getSuccessStatus(showing.visitors);
                    return (
                      <Card key={index} className="overflow-hidden" data-testid={`card-showing-${index}`}>
                        <div
                          className="h-48 bg-cover bg-center"
                          style={{ backgroundImage: `url(${cinemaImage})` }}
                        />
                        <CardHeader>
                          <div className="flex items-start justify-between gap-2">
                            <CardTitle className="font-serif text-xl" data-testid={`text-movie-title-${index}`}>
                              {showing.title}
                            </CardTitle>
                            {status === "successful" && (
                              <Badge variant="default" className="bg-green-600">Success</Badge>
                            )}
                            {status === "failure" && (
                              <Badge variant="destructive">Low</Badge>
                            )}
                          </div>
                          <CardDescription>
                            {new Date(showing.date).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                            <br />
                            {showing.weekday} at {showing.time}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="font-semibold">{showing.visitors} visitors</span>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Programs Tab */}
          <TabsContent value="programs" className="space-y-6">
            <h2 className="font-serif text-3xl mb-6">Cinema Programs</h2>
            <p className="text-muted-foreground mb-6">
              Monthly programs that were distributed locally, showing upcoming movies.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cinemaInfo?.programs.map((program, index) => (
                <Card key={index} data-testid={`card-program-${index}`}>
                  <CardHeader>
                    <CardTitle className="font-serif text-2xl">{program.month}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {program.movies.map((movie, movieIndex) => (
                        <div key={movieIndex} className="flex items-center gap-3 pb-2 border-b last:border-0">
                          <Film className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <div>
                            <div className="font-medium">{movie.title}</div>
                            <div className="text-sm text-muted-foreground">{movie.date}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Statistics Tab */}
          <TabsContent value="statistics" className="space-y-6">
            <h2 className="font-serif text-3xl mb-6">Cinema Statistics</h2>
            
            {statistics && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Overall Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <div className="text-sm text-muted-foreground">Total Showings</div>
                        <div className="text-2xl font-bold">{statistics.totalShowings.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Total Visitors</div>
                        <div className="text-2xl font-bold">{statistics.totalVisitors.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Average per Showing</div>
                        <div className="text-2xl font-bold">
                          {Math.round(statistics.totalVisitors / statistics.totalShowings)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Most Visited Movies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {statistics.mostVisitedMovies.slice(0, 5).map((movie, index) => (
                        <div key={index} className="flex justify-between items-center pb-2 border-b last:border-0">
                          <span className="font-medium">{movie.title}</span>
                          <Badge variant="secondary">{movie.visitors} visitors</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Most Shown Movies</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {statistics.mostShownMovies.slice(0, 5).map((movie, index) => (
                        <div key={index} className="flex justify-between items-center pb-2 border-b last:border-0">
                          <span className="font-medium">{movie.title}</span>
                          <Badge variant="secondary">{movie.count} times</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Visitors by Month</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {Object.entries(statistics.visitorsByMonth)
                        .sort((a, b) => b[1] - a[1])
                        .slice(0, 6)
                        .map(([month, visitors]) => (
                          <div key={month} className="flex justify-between items-center pb-2 border-b last:border-0">
                            <span className="font-medium">{month}</span>
                            <Badge variant="secondary">{visitors.toLocaleString()}</Badge>
                          </div>
                        ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          {/* Photos & News Tab */}
          <TabsContent value="photos" className="space-y-6">
            <h2 className="font-serif text-3xl mb-6">Photos & Newsarticles</h2>
            
            <div className="mb-12">
              <h3 className="font-serif text-2xl mb-4">Historical Photographs</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cinemaInfo?.photos.map((photo, index) => (
                  <Card key={index} className="overflow-hidden" data-testid={`card-photo-${index}`}>
                    <div
                      className="h-64 bg-cover bg-center"
                      style={{ backgroundImage: `url(${cinemaImage})` }}
                    />
                    <CardHeader>
                      <CardTitle className="font-serif">{photo.title}</CardTitle>
                      <CardDescription>{photo.year}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm">{photo.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl mb-4">News Articles</h3>
              <div className="space-y-4">
                {cinemaInfo?.newsArticles.map((article, index) => (
                  <Card key={index} data-testid={`card-article-${index}`}>
                    <CardHeader>
                      <CardTitle className="font-serif text-xl">{article.title}</CardTitle>
                      <CardDescription>
                        {article.newspaper} • {new Date(article.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground italic">"{article.excerpt}"</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* History & Memories Tab */}
          <TabsContent value="history" className="space-y-6">
            {cinemaInfo && (
              <>
                <div className="mb-12">
                  <h2 className="font-serif text-3xl mb-6">{cinemaInfo.history.title}</h2>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="prose prose-lg max-w-none">
                        <p className="text-muted-foreground leading-relaxed">
                          {cinemaInfo.history.content}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
                        <div>
                          <div className="text-sm text-muted-foreground">Established</div>
                          <div className="font-semibold">{cinemaInfo.history.established}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Closed</div>
                          <div className="font-semibold">{cinemaInfo.history.closed}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Capacity</div>
                          <div className="font-semibold">{cinemaInfo.history.capacity}</div>
                        </div>
                        <div>
                          <div className="text-sm text-muted-foreground">Owner</div>
                          <div className="font-semibold text-sm">{cinemaInfo.history.owner}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div>
                  <h2 className="font-serif text-3xl mb-6">People's Memories</h2>
                  <div className="grid grid-cols-1 gap-6">
                    {cinemaInfo.memories.map((memory, index) => (
                      <Card key={index} data-testid={`card-memory-${index}`}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle className="font-serif text-xl">{memory.author}</CardTitle>
                              <CardDescription>Memories from the {memory.year}</CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground italic leading-relaxed">
                            "{memory.text}"
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
