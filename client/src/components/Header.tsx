import { useState } from "react";
import { Link } from "wouter";
import { Search, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu";

const sections = {
  "Places & Geography": [
    { name: "Villages", path: "/villages" },
    { name: "Graves", path: "/graves" },
    { name: "Languages", path: "/languages" },
  ],
  "Collections & Archives": [
    { name: "Cinema", path: "/cinema" },
    { name: "Firefighters", path: "/firefighters" },
    { name: "Historical Items", path: "/items" },
    { name: "Photographers", path: "/photographers" },
  ],
  "Stories & Documents": [
    { name: "News Articles", path: "/news" },
    { name: "Booklets", path: "/booklets" },
    { name: "Short Stories", path: "/stories" },
    { name: "Transcripts", path: "/transcripts" },
  ],
  "Community & People": [
    { name: "People", path: "/people" },
    { name: "Nicknames", path: "/nicknames" },
    { name: "Schools", path: "/school" },
    { name: "Confirmands", path: "/confirmands" },
    { name: "Emigrated", path: "/emigrated" },
  ],
  "Resources": [
    { name: "External Links", path: "/resources" },
  ],
};

export function Header({ onSearchClick }: { onSearchClick: () => void }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" data-testid="link-home">
            <span className="font-serif text-xl font-bold text-foreground hover-elevate px-2 py-1 rounded-md cursor-pointer">
              Historical Society
            </span>
          </Link>

          <div className="hidden md:flex">
            <NavigationMenu>
              <NavigationMenuList>
                {Object.entries(sections).map(([category, items]) => (
                  <NavigationMenuItem key={category}>
                    <NavigationMenuTrigger data-testid={`nav-${category.toLowerCase().replace(/\s+/g, '-')}`}>
                      {category}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid w-[400px] gap-3 p-4">
                        {items.map((item) => (
                          <Link
                            key={item.path}
                            href={item.path}
                            data-testid={`link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            <div className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none hover-elevate">
                              <div className="text-sm font-medium leading-none">
                                {item.name}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
              <NavigationMenuViewport className="top-full" />
            </NavigationMenu>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onSearchClick}
              data-testid="button-search"
            >
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t py-4 md:hidden">
            {Object.entries(sections).map(([category, items]) => (
              <div key={category} className="mb-4">
                <h3 className="mb-2 px-2 text-sm font-semibold text-muted-foreground">
                  {category}
                </h3>
                <div className="space-y-1">
                  {items.map((item) => (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid={`mobile-link-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <div className="block rounded-md px-2 py-2 text-sm hover-elevate">
                        {item.name}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
