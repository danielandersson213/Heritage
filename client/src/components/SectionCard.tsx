import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

interface SectionCardProps {
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  date?: string;
  link: string;
}

export function SectionCard({
  title,
  description,
  imageUrl,
  category,
  date,
  link,
}: SectionCardProps) {
  return (
    <Link href={link}>
      <Card className="overflow-hidden hover-elevate cursor-pointer group h-full flex flex-col" data-testid={`card-section-${title.toLowerCase().replace(/\s+/g, '-')}`}>
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={imageUrl}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="flex flex-1 flex-col gap-3 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="secondary" data-testid={`badge-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
              {category}
            </Badge>
            {date && (
              <span className="text-sm text-muted-foreground" data-testid="text-date">
                {date}
              </span>
            )}
          </div>
          <h3 className="font-serif text-xl font-semibold leading-tight" data-testid="text-card-title">
            {title}
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground" data-testid="text-card-description">
            {description}
          </p>
        </div>
      </Card>
    </Link>
  );
}
