export interface Table {
  id: number;
  restaurant: number;
  number: number;
  seats: number;
  status: "free" | "occupied";
}

export interface TableParams {
  status?: string;
  page?: number;
  page_size?: number;
  time?: string;
  date?: string;
  waiter?: string | number;
}

export interface CreateUpdateTable {
  number: string;
  seats: string;
}

export type TableDisplayState = "free" | "occupied" | "reserved";