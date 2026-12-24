export interface Order {
  id: number;
  restaurant: number;
  waiter: number;
  waiter_name: string;
  table: number;
  table_number: number;
  status: OrderStatus;
  payment_method: string;
  created_at: string;
  closed_at: string | null;
  order_items: OrderItem[];
  total_order_price: string;
}

export interface OrderItem {
  id: number;
  order: number;
  dish: string;
  dish_price: string;
  quantity: number;
  status: string;
  note: null | string;
  total_price: string;
}

export interface CreateOrder {
  table: number;
}

export interface UpdateOrder {
  table?: number;
  payment_method?: PaymentMethod;
}

export interface OrderParams {
  status?: OrderStatus;
  table?: number;
  page?: number;
  mine?: boolean;
}

export type PaymentMethod = "cash" | "card" | "unset";
export type OrderStatus = "open" | "closed";
