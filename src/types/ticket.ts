export interface Benefit {
  id: string;
  name: string;
  description: string;
  icon_url?: string;
}

export interface TicketCategory {
  id: string;
  event_id: string;
  name: string;
  price: number;
  quota: number;
  reserved_quota: number;
  sold_quota: number;
  is_active: boolean;
  benefits: Benefit[];
  created_at: string;
}

export interface Event {
  id: string;
  title: string;
  description?: string;
  start_date: string;
  end_date: string;
  venue?: {
    id: string;
    name: string;
  };
  artist?: {
    id: string;
    name: string;
  };
  banner_url?: string;
  status: string;
  ticket_categories: TicketCategory[];
}

export interface CartItem {
  categoryId: string;
  categoryName: string;
  price: number;
  quantity: number;
}

export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  discount?: number;
  total: number;
}
