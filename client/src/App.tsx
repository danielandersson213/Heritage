import { Switch, Route } from "wouter";
import { useState } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SearchModal } from "@/components/SearchModal";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Villages from "@/pages/Villages";
import VillageDetail from "@/pages/VillageDetail";
import Confirmands from "@/pages/Confirmands";
import Emigrated from "@/pages/Emigrated";
import Nicknames from "@/pages/Nicknames";
import Schools from "@/pages/Schools";
import SchoolDetail from "@/pages/SchoolDetail";
import Booklets from "@/pages/Booklets";
import BookletDetail from "@/pages/BookletDetail";
import Firefighters from "@/pages/Firefighters";
import Items from "@/pages/Items";
import ItemDetail from "@/pages/ItemDetail";
import Resources from "@/pages/Resources";
import Cinema from "@/pages/Cinema";
import NewsArticles from "@/pages/NewsArticles";
import People from "@/pages/People";
import PersonDetail from "@/pages/PersonDetail";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/villages/:id" component={VillageDetail} />
      <Route path="/villages" component={Villages} />
      <Route path="/confirmands/:id">
        {(params) => <VillageDetail />}
      </Route>
      <Route path="/confirmands" component={Confirmands} />
      <Route path="/emigrated/:id">
        {(params) => <VillageDetail />}
      </Route>
      <Route path="/emigrated" component={Emigrated} />
      <Route path="/nicknames/:id">
        {(params) => <VillageDetail />}
      </Route>
      <Route path="/nicknames" component={Nicknames} />
      <Route path="/schools/:id">
        {(params) => <SchoolDetail />}
      </Route>
      <Route path="/school/:id">
        {(params) => <SchoolDetail />}
      </Route>
      <Route path="/school" component={Schools} />
      <Route path="/booklets/:id">
        {(params) => <BookletDetail />}
      </Route>
      <Route path="/booklets" component={Booklets} />
      <Route path="/firefighters" component={Firefighters} />
      <Route path="/items/:id">
        {(params) => <ItemDetail />}
      </Route>
      <Route path="/items" component={Items} />
      <Route path="/cinema" component={Cinema} />
      <Route path="/news" component={NewsArticles} />
      <Route path="/people/:id">
        {(params) => <PersonDetail />}
      </Route>
      <Route path="/people" component={People} />
      <Route path="/resources" component={Resources} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <div className="flex min-h-screen flex-col">
            <Header onSearchClick={() => setSearchOpen(true)} />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
          <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
