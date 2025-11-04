import { sql } from "drizzle-orm";
import { pgTable, text, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Villages table
export const villages = pgTable("villages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  established: text("established").default(""),
  population: text("population").default(""),
  location: text("location").default(""),
  history: text("history").notNull(),
});

export const insertVillageSchema = createInsertSchema(villages).omit({
  id: true,
});

export type InsertVillage = z.infer<typeof insertVillageSchema>;
export type Village = typeof villages.$inferSelect;

// Village Buildings table
export const villageBuildings = pgTable("village_buildings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  villageId: varchar("village_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  buildingType: text("building_type").notNull(),
  yearBuilt: text("year_built").default(""),
  address: text("address").default(""),
  status: text("status").default(""),
  history: text("history").notNull(),
});

export const insertVillageBuildingSchema = createInsertSchema(villageBuildings).omit({
  id: true,
});

export type InsertVillageBuilding = z.infer<typeof insertVillageBuildingSchema>;
export type VillageBuilding = typeof villageBuildings.$inferSelect;

// Village Businesses table
export const villageBusinesses = pgTable("village_businesses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  villageId: varchar("village_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  businessType: text("business_type").notNull(),
  owner: text("owner").default(""),
  yearsActive: text("years_active").default(""),
  location: text("location").default(""),
  history: text("history").notNull(),
});

export const insertVillageBusinessSchema = createInsertSchema(villageBusinesses).omit({
  id: true,
});

export type InsertVillageBusiness = z.infer<typeof insertVillageBusinessSchema>;
export type VillageBusiness = typeof villageBusinesses.$inferSelect;

// Village Residents (People/Nicknames) table
export const villageResidents = pgTable("village_residents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  villageId: varchar("village_id").notNull(),
  name: text("name").notNull(),
  nickname: text("nickname").default(""),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  yearsResident: text("years_resident").default(""),
  occupation: text("occupation").default(""),
  biography: text("biography").notNull(),
});

export const insertVillageResidentSchema = createInsertSchema(villageResidents).omit({
  id: true,
});

export type InsertVillageResident = z.infer<typeof insertVillageResidentSchema>;
export type VillageResident = typeof villageResidents.$inferSelect;

// Keep the original items table for other categories (cinema, firefighters, etc.)
export const items = pgTable("items", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  imageUrl: text("image_url").notNull(),
  date: text("date").default(""),
  location: text("location").default(""),
  contributor: text("contributor").default(""),
  source: text("source").default(""),
  content: text("content").notNull(),
});

export const insertItemSchema = createInsertSchema(items).omit({
  id: true,
});

export type InsertItem = z.infer<typeof insertItemSchema>;
export type Item = typeof items.$inferSelect;

// Type for village with all nested data
export type VillageWithDetails = Village & {
  buildings: VillageBuilding[];
  businesses: VillageBusiness[];
  residents: VillageResident[];
};
