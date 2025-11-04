import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionCard } from "@/components/SectionCard";
import { MapPin, Calendar, User, Share2, Download } from "lucide-react";

interface DetailPageProps {
  title: string;
  imageUrl: string;
  category: string;
  date: string;
  location?: string;
  contributor?: string;
  source?: string;
  content: string;
  relatedItems: Array<{
    title: string;
    description: string;
    imageUrl: string;
    category: string;
    date?: string;
    link: string;
  }>;
}

export default function DetailPage({
  title,
  imageUrl,
  category,
  date,
  location,
  contributor,
  source,
  content,
  relatedItems,
}: DetailPageProps) {
  return (
    <div>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Badge variant="secondary" className="mb-4" data-testid="badge-detail-category">
            {category}
          </Badge>
          <h1 className="mb-6 font-serif text-4xl font-bold md:text-5xl" data-testid="text-detail-title">
            {title}
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            {date && (
              <div className="flex items-center gap-2" data-testid="text-detail-date">
                <Calendar className="h-4 w-4" />
                <span>{date}</span>
              </div>
            )}
            {location && (
              <div className="flex items-center gap-2" data-testid="text-detail-location">
                <MapPin className="h-4 w-4" />
                <span>{location}</span>
              </div>
            )}
            {contributor && (
              <div className="flex items-center gap-2" data-testid="text-detail-contributor">
                <User className="h-4 w-4" />
                <span>{contributor}</span>
              </div>
            )}
          </div>
        </div>

        <Card className="mb-8 overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="h-auto w-full"
            data-testid="img-detail-main"
          />
        </Card>

        <div className="mb-8 flex gap-3">
          <Button variant="outline" data-testid="button-share">
            <Share2 className="mr-2 h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" data-testid="button-download">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
        </div>

        <div className="prose prose-lg max-w-none">
          <div className="mb-8">
            <h2 className="mb-4 font-serif text-2xl font-bold">Description</h2>
            <p className="leading-relaxed text-muted-foreground" data-testid="text-detail-content">
              {content}
            </p>
          </div>

          {source && (
            <Card className="mb-8 p-6">
              <h3 className="mb-2 font-semibold">Source Information</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-detail-source">
                {source}
              </p>
            </Card>
          )}
        </div>
      </div>

      {relatedItems.length > 0 && (
        <div className="border-t bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 font-serif text-3xl font-bold" data-testid="text-related-heading">
              Related Items
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedItems.map((item, index) => (
                <SectionCard key={index} {...item} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
