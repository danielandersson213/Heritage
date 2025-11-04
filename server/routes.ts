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

  const httpServer = createServer(app);
  return httpServer;
}
