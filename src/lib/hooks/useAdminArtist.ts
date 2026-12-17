import { useEffect, useState } from "react";
import { apiClient } from "@/lib/api";

export interface Artist {
  id: string;
  name: string;
  description?: string;
  admin_id: string;
  created_at: string;
}

interface UseAdminArtistReturn {
  artist: Artist | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Hook to fetch the authenticated admin's own artist
 * This endpoint requires the backend to implement GET /artists/me
 */
export function useAdminArtist(): UseAdminArtistReturn {
  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchArtist = async () => {
    try {
      setLoading(true);
      setError(null);

      // Try to fetch from /artists/me endpoint (backend implementation)
      const response = await apiClient.getMyArtist();

      if (response.data) {
        setArtist(response.data);
      } else if (Array.isArray(response)) {
        setArtist(response[0] || null);
      }
    } catch (err: any) {
      console.error("Failed to fetch admin artist:", err);
      setError(err.message || "Failed to fetch artist information");
      setArtist(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArtist();
  }, []);

  return {
    artist,
    loading,
    error,
    refetch: fetchArtist,
  };
}
