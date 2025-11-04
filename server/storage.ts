import { type Item, type InsertItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getItems(category?: string): Promise<Item[]>;
  getItem(id: string): Promise<Item | undefined>;
  createItem(item: InsertItem): Promise<Item>;
  searchItems(query: string, category?: string): Promise<Item[]>;
}

export class MemStorage implements IStorage {
  private items: Map<string, Item>;

  constructor() {
    this.items = new Map();
    this.seedData();
  }

  private seedData() {
    const mockItems: InsertItem[] = [
      // Villages
      {
        title: "St. Mary's Church Restoration",
        description: "Photographs documenting the 1925 restoration of our historic church, including architectural details and community involvement in the preservation effort.",
        category: "Villages",
        imageUrl: "/api/placeholder/villages/1",
        date: "1925",
        location: "Village Center, Historic District",
        contributor: "Thomas Anderson Collection",
        source: "Original photographs donated by the Anderson family, digitized 2024",
        content: "This comprehensive collection documents the extensive restoration work undertaken on St. Mary's Church in 1925. The photographs capture every phase of the restoration process, from the initial assessment of structural damage to the final unveiling of the restored Gothic Revival architecture.",
      },
      {
        title: "Main Street in the 1930s",
        description: "Collection of photographs showing the evolution of our main commercial street during the Great Depression era.",
        category: "Villages",
        imageUrl: "/api/placeholder/villages/2",
        date: "1930-1939",
        content: "Historic photographs documenting Main Street businesses and daily life during the 1930s.",
      },
      // Confirmands
      {
        title: "1920 Confirmation Class at St. Mary's",
        description: "Formal group photograph of the confirmation class, including names and family backgrounds of all confirmands.",
        category: "Confirmands",
        imageUrl: "/api/placeholder/confirmands/1",
        date: "1920",
        content: "Complete documentation of the 1920 confirmation class with individual portraits and family histories.",
      },
      // Emigrated
      {
        title: "Immigration to America 1880-1920",
        description: "Records and correspondence from families who emigrated to the United States, including ship manifests and settlement letters.",
        category: "Emigrated",
        imageUrl: "/api/placeholder/emigrated/1",
        date: "1880-1920",
        content: "Comprehensive records of families who emigrated to America, including passenger lists and personal correspondence.",
      },
      // Nicknames
      {
        title: '"Big John" Anderson - The Village Blacksmith',
        description: "Profile of John Anderson, known throughout the region as 'Big John' for his towering stature and strength at the forge.",
        category: "Nicknames",
        imageUrl: "/api/placeholder/nicknames/1",
        date: "1890-1940",
        content: "Biography and photographs of John Anderson, the legendary village blacksmith known for his exceptional strength and craftsmanship.",
      },
      // Schools
      {
        title: "One-Room Schoolhouse 1885-1925",
        description: "Photographs and records from the original one-room schoolhouse that served grades 1-8 for four decades.",
        category: "School",
        imageUrl: "/api/placeholder/schools/1",
        date: "1885-1925",
        content: "Historical documentation of the one-room schoolhouse including teacher records, student registers, and photographs.",
      },
      {
        title: "Class of 1950 Graduation",
        description: "Complete yearbook and ceremony photographs from the historic graduating class of the post-war era.",
        category: "School",
        imageUrl: "/api/placeholder/schools/2",
        date: "1950",
        content: "Full yearbook archive and graduation ceremony documentation from the Class of 1950.",
      },
    ];

    mockItems.forEach(item => {
      const id = randomUUID();
      const fullItem: Item = {
        id,
        title: item.title,
        description: item.description,
        category: item.category,
        imageUrl: item.imageUrl,
        content: item.content,
        date: item.date || null,
        location: item.location || null,
        contributor: item.contributor || null,
        source: item.source || null,
      };
      this.items.set(id, fullItem);
    });
  }

  async getItems(category?: string): Promise<Item[]> {
    const allItems = Array.from(this.items.values());
    if (category) {
      return allItems.filter(item => item.category === category);
    }
    return allItems;
  }

  async getItem(id: string): Promise<Item | undefined> {
    return this.items.get(id);
  }

  async createItem(insertItem: InsertItem): Promise<Item> {
    const id = randomUUID();
    const item: Item = {
      id,
      title: insertItem.title,
      description: insertItem.description,
      category: insertItem.category,
      imageUrl: insertItem.imageUrl,
      content: insertItem.content,
      date: insertItem.date || null,
      location: insertItem.location || null,
      contributor: insertItem.contributor || null,
      source: insertItem.source || null,
    };
    this.items.set(id, item);
    return item;
  }

  async searchItems(query: string, category?: string): Promise<Item[]> {
    const allItems = await this.getItems(category);
    const lowerQuery = query.toLowerCase();
    return allItems.filter(item => 
      item.title.toLowerCase().includes(lowerQuery) ||
      item.description.toLowerCase().includes(lowerQuery) ||
      item.content.toLowerCase().includes(lowerQuery)
    );
  }
}

export const storage = new MemStorage();
