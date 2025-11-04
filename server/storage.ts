import { 
  type Item, type InsertItem,
  type Village, type InsertVillage,
  type VillageBuilding, type InsertVillageBuilding,
  type VillageBusiness, type InsertVillageBusiness,
  type VillageResident, type InsertVillageResident,
  type VillageWithDetails,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Villages
  getVillages(): Promise<Village[]>;
  getVillage(id: string): Promise<Village | undefined>;
  getVillageWithDetails(id: string): Promise<VillageWithDetails | undefined>;
  createVillage(village: InsertVillage): Promise<Village>;
  
  // Village Buildings
  getVillageBuildings(villageId: string): Promise<VillageBuilding[]>;
  createVillageBuilding(building: InsertVillageBuilding): Promise<VillageBuilding>;
  
  // Village Businesses
  getVillageBusinesses(villageId: string): Promise<VillageBusiness[]>;
  createVillageBusiness(business: InsertVillageBusiness): Promise<VillageBusiness>;
  
  // Village Residents
  getVillageResidents(villageId: string): Promise<VillageResident[]>;
  createVillageResident(resident: InsertVillageResident): Promise<VillageResident>;
  
  // Other items (cinema, firefighters, etc.)
  getItems(category?: string): Promise<Item[]>;
  getItem(id: string): Promise<Item | undefined>;
  createItem(item: InsertItem): Promise<Item>;
  searchItems(query: string, category?: string): Promise<Item[]>;
}

export class MemStorage implements IStorage {
  private villages: Map<string, Village>;
  private villageBuildings: Map<string, VillageBuilding>;
  private villageBusinesses: Map<string, VillageBusiness>;
  private villageResidents: Map<string, VillageResident>;
  private items: Map<string, Item>;

  constructor() {
    this.villages = new Map();
    this.villageBuildings = new Map();
    this.villageBusinesses = new Map();
    this.villageResidents = new Map();
    this.items = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed 67 villages with varied names
    const villageNames = [
      "Ashford", "Blackwood", "Clearwater", "Dunmore", "Elmhurst", "Fairfield", "Greenhill",
      "Hartwell", "Ironbridge", "Kingswood", "Lakeside", "Millbrook", "Newbury", "Oakridge",
      "Pinehurst", "Riverside", "Stonegate", "Thornbury", "Upfield", "Westbrook", "Yarmouth",
      "Alderley", "Bramford", "Cranston", "Deepdale", "Eastham", "Foxley", "Glendale",
      "Haverton", "Ivybridge", "Juniper", "Kensworth", "Longford", "Meadowbrook", "Northgate",
      "Oldham", "Parkside", "Queensbury", "Radley", "Shelton", "Thornhill", "Underwood",
      "Valleyview", "Westfield", "Yardley", "Ashton", "Brightwood", "Copperfield", "Daleview",
      "Eastwood", "Fieldstone", "Greenwood", "Highgate", "Inglewood", "Junewood", "Knightsbridge",
      "Lakeview", "Moorland", "Newbridge", "Oldfield", "Pleasantville", "Rosewood", "Springdale",
      "Timberland", "Woodbridge", "Crossroads", "Hillside", "Mapleton",
    ];

    villageNames.forEach((villageName, index) => {
      const villageId = randomUUID();
      const village: Village = {
        id: villageId,
        name: villageName,
        description: `Historic village with rich heritage dating back to the ${1600 + (index * 3)}s`,
        imageUrl: `/api/placeholder/village/${index}`,
        established: `${1600 + (index * 3)}`,
        population: `${Math.floor(Math.random() * 2000) + 200}`,
        location: `${Math.floor(Math.random() * 50) + 10} miles from county seat`,
        history: `${villageName} was established in the ${1600 + (index * 3)}s and has played an important role in regional history. The village grew around its main industry and became a thriving community center.`,
      };
      this.villages.set(villageId, village);

      // Add sample buildings to first few villages
      if (index < 10) {
        const building1Id = randomUUID();
        this.villageBuildings.set(building1Id, {
          id: building1Id,
          villageId,
          name: `${villageName} Town Hall`,
          description: "Historic town hall building serving as the center of local government",
          imageUrl: `/api/placeholder/building/${index}-1`,
          buildingType: "Government",
          yearBuilt: `${1700 + (index * 5)}`,
          address: "Main Street",
          status: "Active",
          history: `Built in ${1700 + (index * 5)}, this beautiful building has served the community for over ${new Date().getFullYear() - (1700 + (index * 5))} years.`,
        });

        const building2Id = randomUUID();
        this.villageBuildings.set(building2Id, {
          id: building2Id,
          villageId,
          name: `St. Mary's Church`,
          description: "Beautiful historic church with Gothic Revival architecture",
          imageUrl: `/api/placeholder/building/${index}-2`,
          buildingType: "Religious",
          yearBuilt: `${1680 + (index * 7)}`,
          address: "Church Lane",
          status: "Active",
          history: "The cornerstone of the community's spiritual life, featuring stunning stained glass windows.",
        });

        // Add sample businesses
        const business1Id = randomUUID();
        this.villageBusinesses.set(business1Id, {
          id: business1Id,
          villageId,
          name: "Anderson's General Store",
          description: "Family-owned general store serving the community since the 1890s",
          imageUrl: `/api/placeholder/business/${index}-1`,
          businessType: "Retail",
          owner: "Anderson Family",
          yearsActive: "1890-1965",
          location: "Main Street",
          history: "For over 75 years, Anderson's was the heart of village commerce.",
        });

        // Add sample residents
        const resident1Id = randomUUID();
        this.villageResidents.set(resident1Id, {
          id: resident1Id,
          villageId,
          name: "John 'Big John' Anderson",
          nickname: "Big John",
          description: "Village blacksmith known for his towering stature and strength",
          imageUrl: `/api/placeholder/resident/${index}-1`,
          yearsResident: "1890-1940",
          occupation: "Blacksmith",
          biography: "Big John Anderson was a legendary figure in the village, known for his incredible strength and skill at the forge.",
        });
      }
    });

    // Seed other category items (Confirmands, Emigrated, etc.)
    const mockItems: InsertItem[] = [
      {
        title: "1920 Confirmation Class at St. Mary's",
        description: "Formal group photograph of the confirmation class, including names and family backgrounds of all confirmands.",
        category: "Confirmands",
        imageUrl: "/api/placeholder/confirmands/1",
        date: "1920",
        content: "Complete documentation of the 1920 confirmation class with individual portraits and family histories.",
      },
      {
        title: "Immigration to America 1880-1920",
        description: "Records and correspondence from families who emigrated to the United States, including ship manifests and settlement letters.",
        category: "Emigrated",
        imageUrl: "/api/placeholder/emigrated/1",
        date: "1880-1920",
        content: "Comprehensive records of families who emigrated to America, including passenger lists and personal correspondence.",
      },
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

  // Village methods
  async getVillages(): Promise<Village[]> {
    return Array.from(this.villages.values());
  }

  async getVillage(id: string): Promise<Village | undefined> {
    return this.villages.get(id);
  }

  async getVillageWithDetails(id: string): Promise<VillageWithDetails | undefined> {
    const village = this.villages.get(id);
    if (!village) return undefined;

    const buildings = await this.getVillageBuildings(id);
    const businesses = await this.getVillageBusinesses(id);
    const residents = await this.getVillageResidents(id);

    return {
      ...village,
      buildings,
      businesses,
      residents,
    };
  }

  async createVillage(insertVillage: InsertVillage): Promise<Village> {
    const id = randomUUID();
    const village: Village = {
      id,
      name: insertVillage.name,
      description: insertVillage.description,
      imageUrl: insertVillage.imageUrl,
      history: insertVillage.history,
      established: insertVillage.established || null,
      population: insertVillage.population || null,
      location: insertVillage.location || null,
    };
    this.villages.set(id, village);
    return village;
  }

  // Village Buildings methods
  async getVillageBuildings(villageId: string): Promise<VillageBuilding[]> {
    return Array.from(this.villageBuildings.values())
      .filter(b => b.villageId === villageId);
  }

  async createVillageBuilding(insertBuilding: InsertVillageBuilding): Promise<VillageBuilding> {
    const id = randomUUID();
    const building: VillageBuilding = {
      id,
      ...insertBuilding as any,
    };
    this.villageBuildings.set(id, building);
    return building;
  }

  // Village Businesses methods
  async getVillageBusinesses(villageId: string): Promise<VillageBusiness[]> {
    return Array.from(this.villageBusinesses.values())
      .filter(b => b.villageId === villageId);
  }

  async createVillageBusiness(insertBusiness: InsertVillageBusiness): Promise<VillageBusiness> {
    const id = randomUUID();
    const business: VillageBusiness = {
      id,
      ...insertBusiness as any,
    };
    this.villageBusinesses.set(id, business);
    return business;
  }

  // Village Residents methods
  async getVillageResidents(villageId: string): Promise<VillageResident[]> {
    return Array.from(this.villageResidents.values())
      .filter(r => r.villageId === villageId);
  }

  async createVillageResident(insertResident: InsertVillageResident): Promise<VillageResident> {
    const id = randomUUID();
    const resident: VillageResident = {
      id,
      ...insertResident as any,
    };
    this.villageResidents.set(id, resident);
    return resident;
  }

  // Items methods (for other categories)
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
