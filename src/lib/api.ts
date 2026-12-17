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
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    // Use proxy endpoint to avoid CORS
    const response = await fetch("/api/auth/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });

    const resData = await response.json();
    this.clearTokens();
    
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Logout failed", data: resData };
    }
    
    return resData;
  }

  async getCurrentUser(): Promise<ApiResponse<AuthUser>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    // Use proxy endpoint
    const response = await fetch("/api/auth/me", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });

    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to fetch user", data: resData };
    }
    
    return resData;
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

  // Event endpoints (using Next.js proxy to avoid CORS)
  async getEvents(): Promise<ApiResponse<any[]>> {
    const response = await fetch("/api/events", { method: "GET" });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch events", data };
    }
    return data;
  }

  async getEvent(id: string): Promise<ApiResponse<any>> {
    const response = await fetch(`/api/events/${id}`, { method: "GET" });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch event", data };
    }
    return data;
  }

  async createEvent(data: any): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }
    
    console.log("[createEvent] Token available:", !!this.accessToken);
    console.log("[createEvent] Token:", this.accessToken ? this.accessToken.substring(0, 20) + "..." : "null");
    
    const response = await fetch("/api/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(data),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to create event", data: resData };
    }
    return resData;
  }

  async updateEvent(id: string, data: any): Promise<ApiResponse<any>> {
    const response = await fetch(`/api/events/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(data),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to update event", data: resData };
    }
    return resData;
  }

  async cancelEvent(id: string, reason: string): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    console.log("[cancelEvent] Token available:", !!this.accessToken);
    
    const response = await fetch(`/api/events/${id}/cancel`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify({ reason }),
    });
    const resData = await response.json();
    
    console.log("[cancelEvent] Response status:", response.status);
    console.log("[cancelEvent] Response:", resData);
    
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to cancel event", data: resData };
    }
    return resData;
  }

  // Ticket Category endpoints
  async getTicketCategories(eventId: string): Promise<ApiResponse<any[]>> {
    return this.request(`/events/${eventId}/ticket-categories`, {
      method: "GET",
    });
  }

  // Order endpoints
  async createOrder(data: any): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    return this.request("/orders", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async getOrders(): Promise<ApiResponse<any[]>> {
    return this.request("/orders", {
      method: "GET",
    });
  }

  async getOrder(orderId: string): Promise<ApiResponse<any>> {
    return this.request(`/orders/${orderId}`, {
      method: "GET",
    });
  }

  async cancelOrder(orderId: string): Promise<ApiResponse<any>> {
    return this.request(`/orders/${orderId}/cancel`, {
      method: "PATCH",
    });
  }

  // Benefits endpoints
  async getBenefits(): Promise<ApiResponse<any[]>> {
    return this.request("/benefits", {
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

  // Venue endpoints
  async getVenues(): Promise<ApiResponse<any[]>> {
    const response = await fetch("/api/venues", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch venues", data };
    }
    return data;
  }

  async getVenuesByArtist(artistId: string): Promise<ApiResponse<any[]>> {
    const response = await fetch(`/api/venues/artist/${artistId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch venues", data };
    }
    return data;
  }

  async getVenue(id: string): Promise<ApiResponse<any>> {
    const response = await fetch(`/api/venues/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch venue", data };
    }
    return data;
  }

  async createVenue(data: any): Promise<ApiResponse<any>> {
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch("/api/venues", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(data),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to create venue", data: resData };
    }
    return resData;
  }

  async updateVenue(id: string, data: any): Promise<ApiResponse<any>> {
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch(`/api/venues/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(data),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to update venue", data: resData };
    }
    return resData;
  }

  async deleteVenue(id: string): Promise<ApiResponse<any>> {
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch(`/api/venues/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to delete venue", data: resData };
    }
    return resData;
  }

  // Artist endpoints
  async getArtists(): Promise<ApiResponse<any[]>> {
    const response = await fetch("/api/artists", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch artists", data };
    }
    return data;
  }

  async createArtist(data: any): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    console.log("[createArtist] Token available:", !!this.accessToken);
    console.log("[createArtist] Payload:", data);

    const response = await fetch("/api/artists", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(data),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to create artist", data: resData };
    }
    return resData;
  }

  async getArtist(id: string): Promise<ApiResponse<any>> {
    const response = await fetch(`/api/artists/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch artist", data };
    }
    return data;
  }

  async updateArtist(id: string, data: any): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch(`/api/artists/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(data),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to update artist", data: resData };
    }
    return resData;
  }

  async deleteArtist(id: string): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch(`/api/artists/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to delete artist", data: resData };
    }
    return resData;
  }

  // Venue Category endpoints
  async getVenueCategories(): Promise<ApiResponse<any[]>> {
    const response = await fetch("/api/venue-categories", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch venue categories", data };
    }
    // Backend returns plain array, wrap it
    return { data: Array.isArray(data) ? data : data.data || [] };
  }

  async createVenueCategory(categoryData: any): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch("/api/venue-categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(categoryData),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to create venue category", data: resData };
    }
    return resData;
  }

  async updateVenueCategory(id: string, categoryData: any): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch(`/api/venue-categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
      body: JSON.stringify(categoryData),
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to update venue category", data: resData };
    }
    return resData;
  }

  async deleteVenueCategory(id: string): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch(`/api/venue-categories/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const resData = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: resData.error || "Failed to delete venue category", data: resData };
    }
    return resData;
  }


  /**
   * Get the authenticated admin's own artist
   * Requires backend implementation: GET /artists/me
   * This endpoint should be protected and return the artist belonging to the authenticated admin user
   */
  async getMyArtist(): Promise<ApiResponse<any>> {
    // Reload token from localStorage in case it was set after init
    if (typeof window !== "undefined") {
      this.accessToken = localStorage.getItem("access_token");
    }

    const response = await fetch("/api/artists/me", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-auth-token": this.accessToken || "",
      },
    });
    const data = await response.json();
    if (!response.ok) {
      throw { status: response.status, message: data.error || "Failed to fetch your artist", data };
    }
    return data;
  }
}

export const apiClient = new ApiClient();
