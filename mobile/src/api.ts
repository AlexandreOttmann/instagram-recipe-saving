import Constants from "expo-constants";

const BASE_URL: string =
  (Constants.expoConfig?.extra?.apiBaseUrl as string) ?? "http://localhost:8000";

export type RecipeStatus = "pending" | "processing" | "ready" | "failed";

export type Ingredient = {
  name: string;
  quantity?: string;
  unit?: string;
  note?: string;
};

export type Recipe = {
  id: number;
  instagram_url: string;
  status: RecipeStatus;
  error: string;
  title: string;
  creator: string;
  thumbnail_url: string;
  caption: string;
  transcript: string;
  ingredients: Ingredient[];
  steps: string[];
  prep_time_min: number | null;
  cook_time_min: number | null;
  servings: number | null;
  tags: string[];
  created_at: string;
  updated_at: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API ${res.status}: ${body}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  list: () => request<Recipe[]>("/api/recipes/"),
  get: (id: number) => request<Recipe>(`/api/recipes/${id}/`),
  submit: (instagram_url: string) =>
    request<Recipe>("/api/recipes/", {
      method: "POST",
      body: JSON.stringify({ instagram_url }),
    }),
  retry: (id: number) =>
    request<Recipe>(`/api/recipes/${id}/retry/`, { method: "POST" }),
  remove: (id: number) =>
    fetch(`${BASE_URL}/api/recipes/${id}/`, { method: "DELETE" }),
};

export function reelShortcode(url: string): string | null {
  const m = url.match(/instagram\.com\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}

export function isInstagramUrl(url: string): boolean {
  return reelShortcode(url) !== null;
}
