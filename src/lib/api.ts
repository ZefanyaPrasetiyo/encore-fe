const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1";

export interface ApiResponse<T = any> {
  message?: string;
  data?: T;
  error?: string;
  status?: number;
}

export interface Tokens {
  access_token: string;
  refresh_token: string;
}

export interface AuthUser {
  id: string;
  email: string;
  full_name: string;
  role: "superadmin" | "admin" | "staff" | "buyer";
  is_verified: boolean;
}

interface RequestOptions extends RequestInit {
  skipAuth?: boolean;
}

class ApiClient {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
      this.refreshToken = localStorage.getItem("refresh_token");
    }
  }

  setTokens(access: string, refresh: string) {
    this.accessToken = access;
    this.refreshToken = refresh;
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
  }

  clearTokens() {
    this.accessToken = null;
    this.refreshToken = null;
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  private getHeaders(includeAuth = true): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (includeAuth && this.accessToken) {
      headers["Authorization"] = `Bearer ${this.accessToken}`;
    }

    return headers;
  }

  async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<ApiResponse<T>> {
    const url = `${API_BASE_URL}${endpoint}`;
    const includeAuth = options.skipAuth !== true;

    const response = await fetch(url, {
      ...options,
      credentials: "include", // Include cookies in requests
      headers: this.getHeaders(includeAuth),
    });

    const data = await response.json();

    if (!response.ok) {
      throw {
        status: response.status,
        message: data.error || data.message || "Request failed",
        data,
      };
    }

    return data;
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<ApiResponse<AuthUser & Tokens>> {
    return this.request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      skipAuth: true,
    });
  }

  async logout(): Promise<ApiResponse> {
    const response = await this.request("/auth/logout", {
      method: "POST",
    });
    this.clearTokens();
    return response;
  }

  async getCurrentUser(): Promise<ApiResponse<AuthUser>> {
    return this.request("/auth/me", {
      method: "GET",
    });
  }

  async refreshTokens(): Promise<ApiResponse<Tokens>> {
    if (!this.refreshToken) {
      throw new Error("No refresh token available");
    }

    return this.request("/auth/refresh", {
      method: "POST",
      body: JSON.stringify({ refresh_token: this.refreshToken }),
      skipAuth: true,
    });
  }

  // Event endpoints
  async getEvents(): Promise<ApiResponse<any[]>> {
    return this.request("/events", { method: "GET", skipAuth: true });
  }

  async getEvent(id: string): Promise<ApiResponse<any>> {
    return this.request(`/events/${id}`, { method: "GET", skipAuth: true });
  }

  async createEvent(data: any): Promise<ApiResponse<any>> {
    return this.request("/events", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateEvent(id: string, data: any): Promise<ApiResponse<any>> {
    return this.request(`/events/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async cancelEvent(id: string, reason: string): Promise<ApiResponse<any>> {
    return this.request(`/events/${id}/cancel`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });
  }

  // Ticket Category endpoints
  async getTicketCategories(eventId: string): Promise<ApiResponse<any[]>> {
    return this.request(`/events/${eventId}/ticket-categories`, {
      method: "GET",
    });
  }

  async createTicketCategory(data: any): Promise<ApiResponse<any>> {
    return this.request("/ticket-categories", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateTicketCategory(id: string, data: any): Promise<ApiResponse<any>> {
    return this.request(`/ticket-categories/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteTicketCategory(id: string): Promise<ApiResponse<any>> {
    return this.request(`/ticket-categories/${id}`, {
      method: "DELETE",
    });
  }

  // Staff invitation endpoints
  async inviteStaff(artistId: string, data: any): Promise<ApiResponse<any>> {
    return this.request(`/artists/${artistId}/invite-staff`, {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  // Ticket validation endpoints
  async validateTicket(code: string): Promise<ApiResponse<any>> {
    return this.request(`/tickets/${code}/validate`, {
      method: "POST",
    });
  }

  // Cashier endpoints
  async cashierCheckout(data: any): Promise<ApiResponse<any>> {
    return this.request("/cashier/checkout", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }
}

export const apiClient = new ApiClient();
