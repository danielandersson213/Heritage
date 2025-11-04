import { Link } from "wouter";
import { Mail, MapPin, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup");
  };

  return (
    <footer className="border-t bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">About Us</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Dedicated to preserving and sharing our community's rich heritage through digital archives and historical research.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/villages">
                  <span className="text-muted-foreground hover:text-foreground hover-elevate px-1 rounded cursor-pointer" data-testid="link-footer-villages">
                    Villages
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/cinema">
                  <span className="text-muted-foreground hover:text-foreground hover-elevate px-1 rounded cursor-pointer" data-testid="link-footer-cinema">
                    Cinema
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/people">
                  <span className="text-muted-foreground hover:text-foreground hover-elevate px-1 rounded cursor-pointer" data-testid="link-footer-people">
                    People
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/school">
                  <span className="text-muted-foreground hover:text-foreground hover-elevate px-1 rounded cursor-pointer" data-testid="link-footer-school">
                    School
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span data-testid="text-footer-address">123 Heritage Lane, Historic District</span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span data-testid="text-footer-email">info@historicalsociety.org</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span data-testid="text-footer-hours">Mon-Fri: 9AM-5PM</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold">Newsletter</h3>
            <p className="mb-4 text-sm text-muted-foreground">
              Stay updated with new additions to our archive
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                className="flex-1"
                data-testid="input-newsletter"
              />
              <Button type="submit" data-testid="button-newsletter-submit">
                Join
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p data-testid="text-footer-copyright">
            &copy; {new Date().getFullYear()} Historical Society. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
