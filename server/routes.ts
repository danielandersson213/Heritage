import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertItemSchema,
  insertVillageSchema,
  insertVillageBuildingSchema,
  insertVillageBusinessSchema,
  insertVillageResidentSchema,
} from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { readFile, readdir } from "fs/promises";
import { parse } from "csv-parse/sync";
import path from "path";

export async function registerRoutes(app: Express): Promise<Server> {
  // Village routes
  app.get("/api/villages", async (req, res) => {
    try {
      const villages = await storage.getVillages();
      res.json(villages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch villages" });
    }
  });

  app.get("/api/villages/:id", async (req, res) => {
    try {
      const village = await storage.getVillageWithDetails(req.params.id);
      if (!village) {
        return res.status(404).json({ error: "Village not found" });
      }
      res.json(village);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch village" });
    }
  });

  app.post("/api/villages", async (req, res) => {
    try {
      const result = insertVillageSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).message 
        });
      }
      const village = await storage.createVillage(result.data);
      res.status(201).json(village);
    } catch (error) {
      res.status(500).json({ error: "Failed to create village" });
    }
  });

  // Village buildings routes
  app.get("/api/villages/:id/buildings", async (req, res) => {
    try {
      const buildings = await storage.getVillageBuildings(req.params.id);
      res.json(buildings);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch buildings" });
    }
  });

  app.post("/api/villages/:id/buildings", async (req, res) => {
    try {
      const result = insertVillageBuildingSchema.safeParse({
        ...req.body,
        villageId: req.params.id,
      });
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).message 
        });
      }
      const building = await storage.createVillageBuilding(result.data);
      res.status(201).json(building);
    } catch (error) {
      res.status(500).json({ error: "Failed to create building" });
    }
  });

  // Village businesses routes
  app.get("/api/villages/:id/businesses", async (req, res) => {
    try {
      const businesses = await storage.getVillageBusinesses(req.params.id);
      res.json(businesses);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch businesses" });
    }
  });

  app.post("/api/villages/:id/businesses", async (req, res) => {
    try {
      const result = insertVillageBusinessSchema.safeParse({
        ...req.body,
        villageId: req.params.id,
      });
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).message 
        });
      }
      const business = await storage.createVillageBusiness(result.data);
      res.status(201).json(business);
    } catch (error) {
      res.status(500).json({ error: "Failed to create business" });
    }
  });

  // Village residents routes
  app.get("/api/villages/:id/residents", async (req, res) => {
    try {
      const residents = await storage.getVillageResidents(req.params.id);
      res.json(residents);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch residents" });
    }
  });

  app.post("/api/villages/:id/residents", async (req, res) => {
    try {
      const result = insertVillageResidentSchema.safeParse({
        ...req.body,
        villageId: req.params.id,
      });
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).message 
        });
      }
      const resident = await storage.createVillageResident(result.data);
      res.status(201).json(resident);
    } catch (error) {
      res.status(500).json({ error: "Failed to create resident" });
    }
  });

  // Get all items or filter by category (for other sections)
  app.get("/api/items", async (req, res) => {
    try {
      const category = req.query.category as string | undefined;
      const items = await storage.getItems(category);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch items" });
    }
  });

  // Get a single item by ID
  app.get("/api/items/:id", async (req, res) => {
    try {
      const item = await storage.getItem(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch item" });
    }
  });

  // Search items
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      const category = req.query.category as string | undefined;
      
      if (!query) {
        return res.status(400).json({ error: "Query parameter required" });
      }

      const items = await storage.searchItems(query, category);
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to search items" });
    }
  });

  // Create a new item
  app.post("/api/items", async (req, res) => {
    try {
      const result = insertItemSchema.safeParse(req.body);
      if (!result.success) {
        return res.status(400).json({ 
          error: fromZodError(result.error).message 
        });
      }

      const item = await storage.createItem(result.data);
      res.status(201).json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to create item" });
    }
  });

  // Cinema routes - read from CSV/JSON files
  app.get("/api/cinema/years", async (req, res) => {
    try {
      const showingsDir = path.join(process.cwd(), "data/cinema/showings");
      const files = await readdir(showingsDir);
      const years = files
        .filter(f => f.endsWith(".csv"))
        .map(f => f.replace(".csv", ""))
        .sort();
      res.json(years);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch years" });
    }
  });

  app.get("/api/cinema/showings/:year", async (req, res) => {
    try {
      const year = req.params.year;
      const filePath = path.join(process.cwd(), `data/cinema/showings/${year}.csv`);
      const fileContent = await readFile(filePath, "utf-8");
      const records = parse(fileContent, {
        columns: true,
        skip_empty_lines: true
      });
      res.json(records);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch showings" });
    }
  });

  app.get("/api/cinema/info", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/cinema/cinema-info.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cinema info" });
    }
  });

  app.get("/api/cinema/statistics", async (req, res) => {
    try {
      const showingsDir = path.join(process.cwd(), "data/cinema/showings");
      const files = await readdir(showingsDir);
      
      const allShowings: any[] = [];
      for (const file of files) {
        if (file.endsWith(".csv")) {
          const filePath = path.join(showingsDir, file);
          const fileContent = await readFile(filePath, "utf-8");
          const records = parse(fileContent, {
            columns: true,
            skip_empty_lines: true
          });
          allShowings.push(...records);
        }
      }

      // Calculate statistics
      const visitorsByYear: Record<string, number> = {};
      const visitorsByMonth: Record<string, number> = {};
      const movieCounts: Record<string, number> = {};
      const movieVisitors: Record<string, number> = {};

      allShowings.forEach((showing) => {
        const date = new Date(showing.date);
        const year = date.getFullYear().toString();
        const month = date.toLocaleString('en-US', { month: 'long' });
        const visitors = parseInt(showing.visitors);

        visitorsByYear[year] = (visitorsByYear[year] || 0) + visitors;
        visitorsByMonth[month] = (visitorsByMonth[month] || 0) + visitors;
        movieCounts[showing.title] = (movieCounts[showing.title] || 0) + 1;
        movieVisitors[showing.title] = (movieVisitors[showing.title] || 0) + visitors;
      });

      const mostVisitedMovies = Object.entries(movieVisitors)
        .map(([title, visitors]) => ({ title, visitors }))
        .sort((a, b) => b.visitors - a.visitors)
        .slice(0, 10);

      const leastVisitedMovies = Object.entries(movieVisitors)
        .map(([title, visitors]) => ({ title, visitors }))
        .sort((a, b) => a.visitors - b.visitors)
        .slice(0, 10);

      const mostShownMovies = Object.entries(movieCounts)
        .map(([title, count]) => ({ title, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

      res.json({
        visitorsByYear,
        visitorsByMonth,
        mostVisitedMovies,
        leastVisitedMovies,
        mostShownMovies,
        totalShowings: allShowings.length,
        totalVisitors: allShowings.reduce((sum, s) => sum + parseInt(s.visitors), 0),
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to calculate statistics" });
    }
  });

  // News Articles routes
  app.get("/api/newsarticles", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/newsarticles/articles-by-book.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch news articles" });
    }
  });

  // Booklets routes
  app.get("/api/booklets", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/booklets/booklets.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      
      const { search } = req.query;
      
      if (search && typeof search === 'string') {
        const searchLower = search.toLowerCase();
        const filtered = data.booklets.map((booklet: any) => {
          const matchingArticles = booklet.articles.filter((article: any) => {
            const titleMatch = article.title.toLowerCase().includes(searchLower);
            const authorMatch = article.author.toLowerCase().includes(searchLower);
            const keywordsMatch = article.keywords.some((kw: string) => 
              kw.toLowerCase().includes(searchLower)
            );
            return titleMatch || authorMatch || keywordsMatch;
          });
          
          if (matchingArticles.length > 0) {
            return {
              ...booklet,
              articles: matchingArticles,
              matchCount: matchingArticles.length
            };
          }
          return null;
        }).filter((booklet: any) => booklet !== null);
        
        res.json({ booklets: filtered });
      } else {
        res.json(data);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booklets" });
    }
  });

  app.get("/api/booklets/:id", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/booklets/booklets.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      
      const booklet = data.booklets.find((b: any) => b.id === req.params.id);
      
      if (!booklet) {
        return res.status(404).json({ error: "Booklet not found" });
      }
      
      res.json(booklet);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch booklet" });
    }
  });

  // Schools routes
  app.get("/api/schools", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/schools/schools.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch schools" });
    }
  });

  app.get("/api/schools/:id", async (req, res) => {
    try {
      const schoolsPath = path.join(process.cwd(), "data/schools/schools.json");
      const schoolsContent = await readFile(schoolsPath, "utf-8");
      const schoolsData = JSON.parse(schoolsContent);
      
      const school = schoolsData.schools.find((s: any) => s.id === req.params.id);
      
      if (!school) {
        return res.status(404).json({ error: "School not found" });
      }
      
      // Enrich teachers with person details
      const peoplePath = path.join(process.cwd(), "data/people/people.json");
      const peopleContent = await readFile(peoplePath, "utf-8");
      const peopleData = JSON.parse(peopleContent);
      
      const enrichedTeachers = school.teachers.map((teacher: any) => {
        const person = peopleData.people.find((p: any) => p.id === teacher.personId);
        return {
          ...teacher,
          personDetails: person || null
        };
      });
      
      res.json({
        ...school,
        teachers: enrichedTeachers
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch school" });
    }
  });

  // People routes
  app.get("/api/people", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/people/people.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      
      const { search } = req.query;
      
      if (search && typeof search === 'string') {
        const searchLower = search.toLowerCase();
        const filtered = data.people.filter((person: any) => {
          const fullName = `${person.firstName} ${person.lastName}`.toLowerCase();
          const birthName = person.birthName ? person.birthName.toLowerCase() : '';
          return fullName.includes(searchLower) || birthName.includes(searchLower);
        });
        res.json({ people: filtered });
      } else {
        res.json(data);
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch people" });
    }
  });

  app.get("/api/people/:id", async (req, res) => {
    try {
      const filePath = path.join(process.cwd(), "data/people/people.json");
      const fileContent = await readFile(filePath, "utf-8");
      const data = JSON.parse(fileContent);
      
      const person = data.people.find((p: any) => p.id === req.params.id);
      
      if (!person) {
        return res.status(404).json({ error: "Person not found" });
      }
      
      // Helper to get person by id
      const getPerson = (id: string) => data.people.find((p: any) => p.id === id);
      
      // Enrich with related people details
      const enriched = {
        ...person,
        parentsDetails: {
          father: person.parents.father ? getPerson(person.parents.father) : null,
          mother: person.parents.mother ? getPerson(person.parents.mother) : null
        },
        siblingsDetails: person.siblings.map((id: string) => getPerson(id)).filter(Boolean),
        marriagesDetails: person.marriages.map((marriage: any) => ({
          ...marriage,
          spouseDetails: getPerson(marriage.spouse),
          childrenDetails: marriage.children.map((id: string) => getPerson(id)).filter(Boolean)
        }))
      };
      
      res.json(enriched);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch person" });
    }
  });

  // Firefighters routes
  app.get("/api/firefighters", async (req, res) => {
    try {
      const firefightersPath = path.join(process.cwd(), "data", "firefighters", "firefighters.json");
      const fileContent = await readFile(firefightersPath, "utf-8");
      const data = JSON.parse(fileContent);
      res.json(data);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch firefighters data" });
    }
  });

  // Emigrated routes
  app.get("/api/emigrated", async (req, res) => {
    try {
      const emigratedPath = path.join(process.cwd(), "data", "emigrated", "emigrated.json");
      const fileContent = await readFile(emigratedPath, "utf-8");
      const data = JSON.parse(fileContent);
      res.json(data.emigrated);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch emigrated data" });
    }
  });

  // Items routes
  app.get("/api/items", async (req, res) => {
    try {
      const itemsPath = path.join(process.cwd(), "data", "items", "items.json");
      const fileContent = await readFile(itemsPath, "utf-8");
      const data = JSON.parse(fileContent);
      res.json(data.items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch items data" });
    }
  });

  app.get("/api/items/:id", async (req, res) => {
    try {
      const itemsPath = path.join(process.cwd(), "data", "items", "items.json");
      const fileContent = await readFile(itemsPath, "utf-8");
      const data = JSON.parse(fileContent);
      const item = data.items.find((i: any) => i.id === req.params.id);
      
      if (!item) {
        return res.status(404).json({ error: "Item not found" });
      }
      
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch item" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
