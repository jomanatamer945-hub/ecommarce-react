import type { BrandResponse, BrandsResponse } from "@/types/brand.type";
import type { Category } from "@/types/product.type";
import { API_BASE_URL } from "@/lib/api-config";
import { readApiResponse } from "@/lib/api-response";

export async function getBrands(): Promise<BrandsResponse> {
  const response = await fetch(`${API_BASE_URL}/brands`, {
    next: { revalidate: 600 },
  });
  return readApiResponse<BrandsResponse>(response, "Failed to load brands");
}

export async function getCategories(): Promise<{ data: Category[] }> {
  const response = await fetch(`${API_BASE_URL}/categories`, {
    next: { revalidate: 600 },
  });
  return readApiResponse<{ data: Category[] }>(response, "Failed to load categories");
}

export async function getBrand(brandId: string): Promise<BrandResponse> {
  const response = await fetch(
    `${API_BASE_URL}/brands/${encodeURIComponent(brandId)}`,
    { next: { revalidate: 600 } },
  );
  return readApiResponse<BrandResponse>(response, "Failed to load brand");
}

export async function getCategory(categoryId: string): Promise<{ data: Category }> {
  const response = await fetch(
    `${API_BASE_URL}/categories/${encodeURIComponent(categoryId)}`,
    { next: { revalidate: 600 } },
  );
  return readApiResponse<{ data: Category }>(response, "Failed to load category");
}
