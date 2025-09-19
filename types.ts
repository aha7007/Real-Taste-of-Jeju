export interface Restaurant {
  id: string;
  name: string;
  address: string;
  phone: string;
  mainDishes: string[];
}

export interface VisitedRecord {
  restaurantId: string;
  name: string;
  mainDishes: string[];
  visitDate: string;
  notes?: string;
  rating?: number;
}

export type RawRestaurantData = Record<string, { name: string; address: string; phone: string }[]>;

export enum Tab {
  Home = 'Home',
  Menu = 'Menu',
  Random = 'Random',
  History = 'History',
}